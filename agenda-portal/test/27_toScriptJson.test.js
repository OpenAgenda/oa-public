import hbs from 'hbs';
import toScriptJson from '../lib/utils/toScriptJson.js';
import setPageProp from '../lib/utils/setPageProp.js';
import { register } from '../lib/helpers/index.js';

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

  describe('the scriptJson template helper', () => {
    const instance = hbs.create();
    register(instance);

    const render = (template, context) =>
      instance.handlebars.compile(template)(context);

    // A script of the integrator's own, given a contributor's location name.
    const template = '<script>var eventLocation = {{scriptJson location}};</script>';

    it('cannot close the element, and reads back unchanged', () => {
      const html = render(template, { location: { name: hostile } });
      const json = html.slice(
        '<script>var eventLocation = '.length,
        -';</script>'.length,
      );

      expect(json).not.toContain('<');
      expect(JSON.parse(json).name).toBe(hostile);
    });

    it('writes the same with triple braces', () => {
      expect(
        render('{{{scriptJson location}}}', { location: { name: hostile } }),
      ).toBe(
        render('{{scriptJson location}}', { location: { name: hostile } }),
      );
    });

    it('keeps the indentation argument', () => {
      expect(
        render('{{scriptJson location null 2}}', { location: { a: 1 } }),
      ).toBe('{\n  "a": 1\n}');
    });

    it('writes null for a missing value, so the statement stays valid', () => {
      expect(render(template, {})).toBe(
        '<script>var eventLocation = null;</script>',
      );
    });
  });
});
