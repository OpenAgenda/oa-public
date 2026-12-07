// JSON written into an inline `<script>` (the JSON-LD, the page props, the
// `scriptJson` helper) is not safe as `JSON.stringify` leaves it: a string
// holding `</script>` ends the element, and what follows runs as HTML. Every
// `<` escaped as `\u003c` closes that, and any JSON parser reads the same
// string back. U+2028 and U+2029 are escaped as well: valid in JSON, they
// end a string literal in a script run by an engine older than ES2019.
// Same arguments as `JSON.stringify`.
const UNSAFE = /[<\u2028\u2029]/g;
const escape = (char) =>
  `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`;

export default function toScriptJson(...args) {
  const json = JSON.stringify(...args);

  return typeof json === 'string' ? json.replace(UNSAFE, escape) : json;
}
