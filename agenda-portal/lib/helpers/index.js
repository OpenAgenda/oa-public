import { fromMarkdownToHTML } from '@openagenda/md';
import imageToUrl from '../../utils/imageToUrl.js';
import toScriptJson from '../utils/toScriptJson.js';
import loadFilter from './loadFilter.js';
import loadCustom from './loadCustom.js';
import loadWidget from './loadWidget.js';

const fieldSchema = (fieldName, { data }) =>
  data.root.agenda.schema.fields.find((v) => v.field === fieldName);

// JSON for the content of an inline `<script>`, where `json` would let a
// value holding `</script>` end the element. Returned as a safe string, so
// `{{scriptJson x}}` needs no triple braces; `null` stands for a value with no
// JSON form, so `var x = {{scriptJson x}};` stays a valid statement. ONLY in a
// `<script>`: in an HTML attribute, its quotes would end the attribute.
const scriptJson = (hbs) =>
  (...args) =>
    new hbs.SafeString(toScriptJson(...args.slice(0, -1)) ?? 'null');

function loadHelpers(hbs) {
  return {
    mdToHtml: fromMarkdownToHTML,
    json: JSON.stringify,
    scriptJson: scriptJson(hbs),
    object: ({ hash = {} } = {}) => hash,
    array: (...arr) => arr.slice(0, -1),
    concat: (...strings) => strings.slice(0, -1).join(''),
    fieldSchema,
    image: imageToUrl,
    filter: loadFilter(hbs),
    customFilter: loadCustom(hbs, 'filter'),
    widget: loadWidget(hbs),
    customWidget: loadCustom(hbs, 'widget'),
  };
}

export default loadHelpers;

export function register(hbs) {
  return hbs.registerHelper(loadHelpers(hbs));
}
