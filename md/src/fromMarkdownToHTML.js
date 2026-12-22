import { Marked, marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';

function extractDomain(url = '') {
  const parts = url
    .split('?')
    .shift()
    .replace(/^http(s|):\/\//, '')
    .split('/');
  return parts.shift();
}

function isSelfDomain(domain, link) {
  if (link[0] === '/' && link[1] !== '/') {
    return true;
  }

  return extractDomain(link) === domain.split('//').pop();
}

// The `rel` of user-generated content (`ugc`) whose links pass the site no
// endorsement (`nofollow`): what search engines ask a site to set on links it
// shows but did not write. For `externalLinkRel`.
export const USER_CONTENT = Object.freeze({ externalLinkRel: 'ugc nofollow' });

// Stands for the page's own origin while resolving an address, so a relative one
// is told apart from one naming a host.
const SELF = 'self.invalid';
const SELF_BASES = [`https://${SELF}/`, `http://${SELF}/`];

const hostOf = (domain) => {
  try {
    return new URL(domain.includes('//') ? domain : `https://${domain}`).host;
  } catch {
    return null;
  }
};

// Whether a link leaves the site, read the way a browser reads it: spaces
// trimmed, backslashes taken for slashes, scheme and host compared without
// case. A web address on another host leaves it; a relative address, a
// fragment, or another scheme (`mailto:`, `tel:`) does not. An address that
// cannot be parsed is taken to leave: nothing says it stays.
function leavesSite(href, selfHost) {
  const value = href.trim().replace(/\\/g, '/');
  if (value === '' || value.startsWith('#')) return false;

  // Read from a page of either scheme: the HTML is also shown on other sites,
  // and `https:host` (no slashes) is relative on an https page but names a host
  // on an http one, as `http:host` does the other way round.
  return SELF_BASES.some((base) => {
    let url;
    try {
      url = new URL(value, base);
    } catch {
      return true;
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
    return url.host !== SELF && url.host !== selfHost;
  });
}

const LINK_ELEMENTS = new Set(['a', 'area']);

// Adds the `rel` tokens to every link that leaves the site, off `selfDomain`
// when one is given. On the sanitized tree, so a link written as raw HTML in
// the markdown, which marked's link renderer never sees, gets them too: an
// `<a>`, HTML or SVG, or an image map's `<area>`. Tokens already there are
// kept.
function addExternalLinkRel(rel, selfDomain) {
  const added = rel.split(/\s+/).filter(Boolean);
  const selfHost = selfDomain ? hostOf(selfDomain) : null;

  return (node) => {
    if (!LINK_ELEMENTS.has(node.nodeName.toLowerCase())) return;
    const href = node.getAttribute('href') ?? node.getAttribute('xlink:href');
    if (href === null || !leavesSite(href, selfHost)) return;

    const tokens = new Set(
      (node.getAttribute('rel') ?? '').split(/\s+/).filter(Boolean),
    );
    added.forEach((token) => tokens.add(token));
    node.setAttribute('rel', [...tokens].join(' '));
  };
}

// Cleans HTML written by users: whatever could run a script is removed.
// `externalLinkRel`: the `rel` of links that leave the site (see
// `USER_CONTENT`), off `selfDomain` when one is given.
export function sanitizeHTML(html, options = {}) {
  const { selfDomain = null, externalLinkRel = null } = options;

  const purifyOptions = { ADD_ATTR: ['target'] };
  if (!externalLinkRel) return DOMPurify.sanitize(html, purifyOptions);

  // DOMPurify's hooks are global to its instance: this one is removed as soon
  // as this (synchronous) sanitization is done, so no other caller sees it.
  const hook = addExternalLinkRel(externalLinkRel, selfDomain);
  DOMPurify.addHook('afterSanitizeAttributes', hook);
  try {
    return DOMPurify.sanitize(html, purifyOptions);
  } finally {
    DOMPurify.removeHook('afterSanitizeAttributes', hook);
  }
}

// `selfDomain`: links off this domain open in a new tab.
// `externalLinkRel`: see `sanitizeHTML`; applied while sanitizing, so only with
// `sanitize`.
export default function fromMarkdownToHTML(md, options = {}) {
  const {
    selfDomain = null,
    sanitize = true,
    externalLinkRel = null,
  } = options;

  const markedWithRenderer = selfDomain
    ? new Marked({
      renderer: {
        link(href, title, text) {
          return `<a href="${href}" ${isSelfDomain(selfDomain, href) ? '' : 'target="_blank"'}>${text}</a>`;
        },
      },
    })
    : undefined;

  const HTML = selfDomain
    ? markedWithRenderer.parse(md || '', { breaks: true })
    : marked(md || '', { breaks: true });

  if (!sanitize) {
    // Set while sanitizing: without it, the option would do nothing, silently.
    if (externalLinkRel) {
      throw new TypeError('externalLinkRel needs sanitize');
    }
    return HTML;
  }

  return sanitizeHTML(HTML, { selfDomain, externalLinkRel });
}
