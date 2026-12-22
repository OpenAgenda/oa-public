import fs from 'node:fs/promises';
import * as url from 'node:url';
import {
  fromMarkdownToHTML,
  sanitizeHTML,
  USER_CONTENT,
} from '../src/index.js';

const __dirname = url.fileURLToPath(new URL('.', import.meta.url));

const withSubtitleMarkdown = await fs.readFile(
  `${__dirname}/fixtures/withSubtitle.md`,
  'utf-8',
);
const withSubtitleHTML = await fs.readFile(
  `${__dirname}/fixtures/withSubtitle.html`,
  'utf-8',
);
const withDoubleEndOfLines = await fs.readFile(
  `${__dirname}/fixtures/withDoubleEndOfLines.md`,
  'utf-8',
);

const withSingleEndOfLines = withDoubleEndOfLines.replace(/\n\n/, '\n');

describe('fromMarkdownToHTML', () => {
  test('from can handle nothingness', () => {
    expect(fromMarkdownToHTML()).toBe('');
  });

  test('basic', () => {
    expect(fromMarkdownToHTML('Yeay\n====')).toBe('<h1>Yeay</h1>\n');
  });

  test('href are maintained in links', () => {
    expect(fromMarkdownToHTML('Here is a link: [Kaoré](https://kao.re)')).toBe(
      '<p>Here is a link: <a href="https://kao.re">Kaoré</a></p>\n',
    );
  });

  test('A line break inserts a <br>', () => {
    const r = fromMarkdownToHTML(['Here is a line', 'Next line'].join('\n'));

    expect(r).toBe('<p>Here is a line<br>Next line</p>\n');
  });

  test('double new line creates new paragraph', () => {
    expect(fromMarkdownToHTML(withDoubleEndOfLines))
      .toBe(`<p>Swift, Jonathan de son prénom. Ce nom vous dit quelque chose ? Bingo ! C’est bien l’auteur du livre Les voyages de Gulliver, écrit au début du XVIIIe siècle.L’histoire d’un marin échouant sur l’île de Lilliput. Par la magie d’un colossal changement d’échelle, il se transforme subitement en géant, capturé par des êtres pas plus hauts que 6 pouces. Transposées dans le monde actuel, les images de ce théâtre d’ombres et d’objets se combinent à la vidéo, pour une expédition merveilleuse où l’immense rejoint le minuscule.</p>
<p><em>Atelier enfants-adultes "Mon ombre est un autre" :15 h, sur réservation Goûter et surprise : 16 h, 8 €</em></p>
`);
  });

  test('single new line creates line break', () => {
    expect(fromMarkdownToHTML(withSingleEndOfLines)).toBe(
      '<p>Swift, Jonathan de son prénom. Ce nom vous dit quelque chose ? Bingo ! C’est bien l’auteur du livre Les voyages de Gulliver, écrit au début du XVIIIe siècle.L’histoire d’un marin échouant sur l’île de Lilliput. Par la magie d’un colossal changement d’échelle, il se transforme subitement en géant, capturé par des êtres pas plus hauts que 6 pouces. Transposées dans le monde actuel, les images de ce théâtre d’ombres et d’objets se combinent à la vidéo, pour une expédition merveilleuse où l’immense rejoint le minuscule.<br><em>Atelier enfants-adultes "Mon ombre est un autre" :15 h, sur réservation Goûter et surprise : 16 h, 8 €</em></p>\n',
    );
  });

  test('multiple links', () => {
    const r = fromMarkdownToHTML(
      [
        'Nothing worked. Here is a first one: [https://le_monde.fr](https://le_monde.fr)',
        'And the same [https://le_monde.fr](https://le_monde.fr)',
        '',
        '[https://le_monde.fr](https://le_monde.fr) and a [https://www.youtube.com/watch?v=io2d_cpoLDg](https://www.youtube.com/watch?v=io2d_cpoLDg) link and one with a [label](https://www.youtube.com/watch?v=io2d_cpoLDg)',
      ].join('\n'),
    );

    expect(r).toBe(
      [
        '<p>Nothing worked. Here is a first one: <a href="https://le_monde.fr">https://le_monde.fr</a><br>And the same <a href="https://le_monde.fr">https://le_monde.fr</a></p>',
        '<p><a href="https://le_monde.fr">https://le_monde.fr</a> and a <a href="https://www.youtube.com/watch?v=io2d_cpoLDg">https://www.youtube.com/watch?v=io2d_cpoLDg</a> link and one with a <a href="https://www.youtube.com/watch?v=io2d_cpoLDg">label</a></p>',
        '',
      ].join('\n'),
    );
  });

  test('list', () => {
    const r = fromMarkdownToHTML(`A list

*   One
*   Two
*   Three
`);

    expect(r).toBe(`<p>A list</p>
<ul>
<li>One</li>
<li>Two</li>
<li>Three</li>
</ul>
`);
  });

  test('Subtitle', () => {
    expect(fromMarkdownToHTML(withSubtitleMarkdown)).toBe(withSubtitleHTML);
  });

  describe('selfDomain option', () => {
    test('same domain gives no target blank links', () => {
      expect(
        fromMarkdownToHTML(
          'Un site qui marche à peu près: [OpenAgenda](https://openagenda.com)',
          { selfDomain: 'https://openagenda.com' },
        ),
      ).toBe(
        '<p>Un site qui marche à peu près: <a href="https://openagenda.com">OpenAgenda</a></p>\n',
      );
    });

    // Attribute order below is DOMPurify's serialisation, not a contract of
    // ours: it emits `href` before `target` since 3.4.12.
    test('different domain from self domain sees target attribute set in tag', () => {
      expect(
        fromMarkdownToHTML(
          'Un site qui marche à peu près: [OpenAgenda](https://openagenda.com)',
          { selfDomain: 'https://anothersite.com' },
        ),
      ).toBe(
        '<p>Un site qui marche à peu près: <a href="https://openagenda.com" target="_blank">OpenAgenda</a></p>\n',
      );
    });

    test('unset selfDomain option means no target attribute', () => {
      expect(
        fromMarkdownToHTML(
          'Un site qui marche à peu près: [OpenAgenda](https://openagenda.com)',
        ),
      ).toBe(
        '<p>Un site qui marche à peu près: <a href="https://openagenda.com">OpenAgenda</a></p>\n',
      );
    });
  });

  describe('externalLinkRel option', () => {
    const relOf = (html) => /rel="([^"]*)"/.exec(html)?.[1];

    test('without it, links carry no rel - the output is unchanged', () => {
      expect(relOf(fromMarkdownToHTML('[x](https://example.com)'))).toBe(
        undefined,
      );
    });

    test('sets it on a markdown link that leaves the site', () => {
      expect(
        relOf(fromMarkdownToHTML('[x](https://example.com/a)', USER_CONTENT)),
      ).toBe('ugc nofollow');
      expect(
        relOf(fromMarkdownToHTML('<https://example.com>', USER_CONTENT)),
      ).toBe('ugc nofollow');
    });

    // marked's link renderer never sees an `<a>` written as raw HTML.
    test('sets it on a raw HTML link too, keeping the tokens there', () => {
      expect(
        relOf(
          fromMarkdownToHTML(
            '<a href="https://example.com" rel="noopener">x</a>',
            USER_CONTENT,
          ),
        ),
      ).toBe('noopener ugc nofollow');
    });

    test('leaves the links that stay on the site alone', () => {
      expect(relOf(fromMarkdownToHTML('[x](/agendas)', USER_CONTENT))).toBe(
        undefined,
      );
      expect(relOf(fromMarkdownToHTML('[x](#top)', USER_CONTENT))).toBe(
        undefined,
      );
      expect(
        relOf(fromMarkdownToHTML('[x](mailto:a@example.com)', USER_CONTENT)),
      ).toBe(undefined);
      expect(
        relOf(
          fromMarkdownToHTML('[x](https://openagenda.com/a)', {
            ...USER_CONTENT,
            selfDomain: 'https://openagenda.com',
          }),
        ),
      ).toBe(undefined);
    });

    test('combines with selfDomain', () => {
      expect(
        fromMarkdownToHTML('[x](https://example.com)', {
          ...USER_CONTENT,
          selfDomain: 'https://openagenda.com',
        }),
      ).toBe(
        '<p><a href="https://example.com" target="_blank" rel="ugc nofollow">x</a></p>\n',
      );
    });

    // Raw HTML a browser still follows off the site, written to slip past a
    // check on the literal attribute.
    test('sets it on the raw HTML forms a browser reads as leaving', () => {
      for (const md of [
        '<a href=" https://example.com">x</a>',
        '<a href="https:\\\\example.com">x</a>',
        '<a href="HTTPS://example.com">x</a>',
        '<a href="//example.com">x</a>',
        // No slashes: relative on an https page, another host on an http one.
        '<a href="https:example.com">x</a>',
        '<a href="http:example.com">x</a>',
        '<svg><a href="https://example.com"><text>x</text></a></svg>',
        '<map name="m"><area href="https://example.com" alt="x"></map>',
      ]) {
        expect([md, relOf(fromMarkdownToHTML(md, USER_CONTENT))]).toEqual([
          md,
          'ugc nofollow',
        ]);
      }
    });

    test('tells its own host apart whatever its case or scheme', () => {
      for (const href of [
        'HTTPS://openagenda.com/a',
        '//openagenda.com/a',
        'https://OpenAgenda.com/a',
      ]) {
        expect(
          relOf(
            fromMarkdownToHTML(`<a href="${href}">x</a>`, {
              ...USER_CONTENT,
              selfDomain: 'https://openagenda.com/',
            }),
          ),
        ).toBe(undefined);
      }
    });

    test('refuses to do nothing without sanitizing', () => {
      expect(() =>
        fromMarkdownToHTML('[x](https://example.com)', {
          ...USER_CONTENT,
          sanitize: false,
        })).toThrow('externalLinkRel needs sanitize');
    });

    // The hook lives on DOMPurify's shared instance.
    test('does not outlive its call', () => {
      fromMarkdownToHTML('[x](https://example.com)', USER_CONTENT);

      expect(relOf(fromMarkdownToHTML('[x](https://example.com)'))).toBe(
        undefined,
      );
    });
  });
});

describe('sanitizeHTML', () => {
  test('removes what could run a script and keeps the rest as written', () => {
    expect(
      sanitizeHTML(
        '<p>*as is* <b>bold</b><img src="x" onerror="alert(1)"><script>alert(1)</script> <a href="javascript:alert(1)">x</a></p>',
      ),
    ).toBe('<p>*as is* <b>bold</b><img src="x"> <a>x</a></p>');
  });

  test('sets the rel of the links that leave the site when asked to', () => {
    const html = '<a href="https://example.com">x</a>';

    expect(sanitizeHTML(html)).toBe(html);
    expect(sanitizeHTML(html, USER_CONTENT)).toBe(
      '<a href="https://example.com" rel="ugc nofollow">x</a>',
    );
  });
});
