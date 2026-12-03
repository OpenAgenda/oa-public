import toScriptJson from '../lib/utils/toScriptJson.js';
import setPageProp from '../lib/utils/setPageProp.js';

const hostile = 'Lieu</script><script>alert(1)</script>';

describe('27 - JSON written into a script element', () => {
  it('escapes every `<` and reads back unchanged', () => {
    const json = toScriptJson({ name: hostile }, null, 2);

    expect(json).not.toContain('<');
    expect(JSON.parse(json).name).toBe(hostile);
  });

  it('escapes U+2028 and U+2029, which an engine before ES2019 refuses in a script', () => {
    const value = 'a\u2028b\u2029c';
    const json = toScriptJson(value);

    expect(json).toBe('"a\\u2028b\\u2029c"');
    expect(JSON.parse(json)).toBe(value);
  });

  it('passes undefined through, as JSON.stringify does', () => {
    expect(toScriptJson(undefined)).toBeUndefined();
  });

  it('escapes the page props', () => {
    const req = { app: { locals: { lang: 'fr' } }, data: {} };

    setPageProp(req, 'aggregations', [{ label: hostile }]);

    expect(req.data.pageProps).not.toContain('<');
    expect(JSON.parse(req.data.pageProps).aggregations[0].label).toBe(hostile);
  });
});
