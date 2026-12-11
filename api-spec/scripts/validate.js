import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { parse } from 'yaml';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const specUrl = new URL('../openapi.yaml', import.meta.url);
const doc = parse(readFileSync(specUrl, 'utf8'));

const errors = [];

for (const key of ['openapi', 'info', 'paths']) {
  if (!doc?.[key]) errors.push(`missing top-level "${key}"`);
}
if (doc?.openapi && !String(doc.openapi).startsWith('3.1')) {
  errors.push(`expected OpenAPI 3.1.x, got "${doc.openapi}"`);
}

function resolveLocalRef(ref) {
  const segments = ref
    .slice(2)
    .split('/')
    .map((s) => s.replace(/~1/g, '/').replace(/~0/g, '~'));
  let node = doc;
  for (const seg of segments) {
    if (node == null || typeof node !== 'object') return undefined;
    node = node[seg];
  }
  return node;
}

let refCount = 0;
(function walk(node, trail) {
  if (Array.isArray(node)) {
    node.forEach((v, i) => walk(v, `${trail}[${i}]`));
  } else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      if (k === '$ref' && typeof v === 'string') {
        refCount += 1;
        if (!v.startsWith('#/')) {
          errors.push(
            `external $ref not supported in slice 1: "${v}" at ${trail}`,
          );
        } else if (resolveLocalRef(v) === undefined) {
          errors.push(`unresolved $ref "${v}" at ${trail}`);
        }
      } else {
        walk(v, `${trail}/${k}`);
      }
    }
  } else if (typeof node === 'string') {
    // A folded scalar (`>`) joins its lines with a SPACE, so a line broken
    // after a hyphen resolves to `self- contained` - a word the reader sees,
    // the SDK types and the MCP card renders. It has come back three times.
    // A slash and an underscore break the same way, in a URL, a path or a
    // snake_case name.
    //
    // Only the RESOLVED string shows it. The source cannot be read for this:
    // a line ending in a separator is legitimate there (a `website:` value
    // ending in `/`), and every `>-` header would match. A separator used as
    // punctuation carries a space BEFORE it, so it never matches here.
    const broken = node.match(/\w+[-_/] \w+/g);
    if (broken) {
      errors.push(
        `line broken after a separator, folds to "${broken.join('", "')}" at ${trail}`,
      );
    }
  }
}(doc, ''));

// Example validation — every example must validate against its own schema, so a
// drifting example (renamed field, wrong enum, extra key under
// `additionalProperties: false`, malformed date) fails here instead of silently
// going stale in the docs. Covers schema-level examples (including nested field
// examples) plus media-type / parameter / header examples.
const schemas = doc.components?.schemas ?? {};
const ajv = new Ajv2020({ strict: false, allowUnionTypes: true });
addFormats(ajv);

let exampleCount = 0;
let compileId = 0;
const validatorCache = new Map();

// Compile a schema with the component schemas in scope so `$ref`s resolve. A
// pure `$ref` site is cached so repeated references reuse one validator.
function validatorFor(schema, where) {
  const cacheKey = typeof schema?.$ref === 'string' ? schema.$ref : null;
  if (cacheKey && validatorCache.has(cacheKey)) return validatorCache.get(cacheKey);
  let validate = null;
  try {
    compileId += 1;
    validate = ajv.compile({
      $id: `oa-check-${compileId}`,
      components: { schemas },
      ...schema,
    });
  } catch (e) {
    errors.push(`cannot compile schema for example at ${where}: ${e.message}`);
  }
  if (cacheKey) validatorCache.set(cacheKey, validate);
  return validate;
}

function checkExample(schema, value, where) {
  const validate = validatorFor(schema, where);
  if (!validate) return;
  exampleCount += 1;
  if (!validate(value)) {
    for (const e of validate.errors) {
      errors.push(
        `invalid example at ${where}${e.instancePath} — ${e.message} ${JSON.stringify(e.params)}`,
      );
    }
  }
}

// Recurse a schema object, validating its own `example`/`examples` and those of
// every nested subschema. At schema level `examples` is the JSON Schema array form.
const SUB_SINGLE = [
  'items',
  'additionalProperties',
  'not',
  'if',
  'then',
  'else',
  'contains',
  'propertyNames',
];
const SUB_MAP = ['properties', 'patternProperties', '$defs', 'definitions'];
const SUB_ARRAY = ['allOf', 'anyOf', 'oneOf', 'prefixItems'];

function walkSchema(schema, where) {
  if (!schema || typeof schema !== 'object') return;
  if ('example' in schema) checkExample(schema, schema.example, where);
  if (Array.isArray(schema.examples)) {
    schema.examples.forEach((ex, i) =>
      checkExample(schema, ex, `${where}/examples[${i}]`));
  }
  for (const k of SUB_SINGLE) {
    if (schema[k] && typeof schema[k] === 'object') walkSchema(schema[k], `${where}/${k}`);
  }
  for (const k of SUB_MAP) {
    if (schema[k] && typeof schema[k] === 'object') {
      for (const [p, s] of Object.entries(schema[k])) walkSchema(s, `${where}/${k}/${p}`);
    }
  }
  for (const k of SUB_ARRAY) {
    if (Array.isArray(schema[k])) schema[k].forEach((s, i) => walkSchema(s, `${where}/${k}[${i}]`));
  }
}

for (const [name, schema] of Object.entries(schemas)) {
  walkSchema(schema, `#/components/schemas/${name}`);
}

// Media-type / parameter / header example sites: any object carrying BOTH a
// `schema` and an `example`, or `examples` in the OpenAPI map form ({name:{value}}).
(function walkSites(node, trail) {
  if (Array.isArray(node)) {
    node.forEach((v, i) => walkSites(v, `${trail}[${i}]`));
  } else if (node && typeof node === 'object') {
    if (node.schema && typeof node.schema === 'object') {
      if ('example' in node) checkExample(node.schema, node.example, `${trail}/example`);
      if (
        node.examples
        && typeof node.examples === 'object'
        && !Array.isArray(node.examples)
      ) {
        for (const [exName, ex] of Object.entries(node.examples)) {
          if (ex && typeof ex === 'object' && 'value' in ex) {
            checkExample(node.schema, ex.value, `${trail}/examples/${exName}`);
          }
        }
      }
    }
    for (const [k, v] of Object.entries(node)) walkSites(v, `${trail}/${k}`);
  }
}(doc, ''));

// Every response body must name its schema. An inline one has no name to
// print, so a reader is handed a type no section defines and cannot look up:
// the MCP card falls back to `Object`, Scalar shows an anonymous shape, and the
// SDK types it as a literal. `ValidationVerdict` was the last one, and naming
// it fixed that response; this keeps the next one from being written at all.
// A `oneOf` of `$ref`s is named too - the card renders the branches.
function responseSchemaIsNamed(schema) {
  if (!schema || typeof schema !== 'object') return true;
  if (typeof schema.$ref === 'string') return true;
  const variants = schema.oneOf ?? schema.anyOf;
  return (
    Array.isArray(variants)
    && variants.length > 0
    && variants.every((v) => typeof v?.$ref === 'string')
  );
}

function checkResponses(responses, trail) {
  for (const [status, response] of Object.entries(responses ?? {})) {
    if (response?.$ref) continue; // a shared component, checked at its own site
    const schema = response?.content?.['application/json']?.schema;
    if (schema && !responseSchemaIsNamed(schema)) {
      errors.push(`response body is not a named schema at ${trail}/${status}`);
    }
  }
}

for (const [path, item] of Object.entries(doc?.paths ?? {})) {
  for (const [method, op] of Object.entries(item ?? {})) {
    if (op && typeof op === 'object' && op.responses) {
      checkResponses(op.responses, `#/paths/${path}/${method}/responses`);
    }
  }
}
checkResponses(doc?.components?.responses, '#/components/responses');

// [Lot D1] READ AND WRITE TWINS: EVERY WRITTEN PROPERTY HAS THE SAME READ TWIN.
//
// An occurrence and its inventory rows have a read shape and a write shape
// (`Timing` / `TimingInput`, `TimingAvailability` / `TimingAvailabilityInput`).
// Their descriptions differ, and must: each says what it means in its own
// direction. Their CONSTRAINTS are copied one by one, and nothing else ties
// them: a lot changing one side only would leave this script green while the
// published `zTimingInput` (api-client, and the MCP cards) refuses a body the
// server accepts, or the reverse. Review finding on #990.
//
// So, per pair, with descriptions set aside:
//   - the schema-level keywords are equal;
//   - every property the write shape declares exists on the read shape with
//     the same constraints;
//   - the read shape declares nothing more than its `readOnly` list: keys
//     only a read computes: the row's `bookingUrl` (lot D2), the per-date
//     booking page the read joins onto it.
//   - a read shape never references a write twin, and a write shape never
//     references the read twin of a pair (the one reference that differs,
//     named alike for the comparison above).
const TWINS = [
  { read: 'Timing', written: 'TimingInput', readOnly: [] },
  {
    read: 'TimingAvailability',
    written: 'TimingAvailabilityInput',
    readOnly: ['bookingUrl'],
  },
  // [Lot D5] `source` says where a served entry comes from; a write never
  // carries it.
  { read: 'Registration', written: 'RegistrationInput', readOnly: ['source'] },
];
const twinRef = (name) => `#/components/schemas/${name}`;
const READ_OF = new Map(
  TWINS.map((t) => [twinRef(t.written), twinRef(t.read)]),
);
const WRITE_OF = new Map(
  TWINS.map((t) => [twinRef(t.read), twinRef(t.written)]),
);

// `description` is dropped where it is the schema keyword, not where it is the
// NAME of a property inside `properties`, whose drift has to be seen.
function constraintsOf(value, inProperties = false) {
  if (Array.isArray(value)) return value.map((item) => constraintsOf(item));
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => inProperties || key !== 'description')
      .map(([key, inner]) => [
        key,
        key === '$ref'
          ? (READ_OF.get(inner) ?? inner)
          : constraintsOf(inner, !inProperties && key === 'properties'),
      ]),
  );
}

function refsIn(node, found = []) {
  if (Array.isArray(node)) node.forEach((v) => refsIn(v, found));
  else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      if (k === '$ref' && typeof v === 'string') found.push(v);
      else refsIn(v, found);
    }
  }
  return found;
}

// Object key order is not a constraint: compare structurally. (Arrays such as
// `required` and `enum` still compare in order.)
const same = isDeepStrictEqual;

for (const { read, written, readOnly } of TWINS) {
  const r = schemas[read];
  const w = schemas[written];
  const where = `${written} / ${read}`;
  if (!r || !w) {
    errors.push(`twins ${where}: both schemas must exist`);
    continue;
  }
  const { properties: rProps = {}, ...rTop } = r;
  const { properties: wProps = {}, ...wTop } = w;
  if (!same(constraintsOf(wTop), constraintsOf(rTop))) {
    errors.push(`twins ${where}: schema-level constraints differ`);
  }
  for (const [key, wProp] of Object.entries(wProps)) {
    if (!(key in rProps)) {
      errors.push(`twins ${where}: written property "${key}" has no read twin`);
    } else if (!same(constraintsOf(wProp), constraintsOf(rProps[key]))) {
      errors.push(
        `twins ${where}: property "${key}" is constrained differently`,
      );
    }
  }
  for (const key of Object.keys(rProps)) {
    if (!(key in wProps) && !readOnly.includes(key)) {
      errors.push(
        `twins ${where}: read property "${key}" is not written and not listed read-only`,
      );
    }
  }
  for (const key of readOnly) {
    if (!(key in rProps) || key in wProps) {
      errors.push(
        `twins ${where}: read-only "${key}" must be on the read shape only`,
      );
    }
  }
  for (const ref of refsIn(r)) {
    if (READ_OF.has(ref)) errors.push(`twins ${where}: the read shape references ${ref}`);
  }
  for (const ref of refsIn(w)) {
    if (WRITE_OF.has(ref)) errors.push(`twins ${where}: the write shape references ${ref}`);
  }
}

// A WRITE BODY NEVER REACHES THE READ TWIN OF A PAIR. The comparison above
// ties the two shapes of a pair to each other, and says nothing of which one
// a request body points to: `EventInput.registration.items` pointed at
// `Registration` would leave every check green and publish `source` as
// writable, when the server refuses it (review finding on #1122, F8). Every
// request body is followed through its references, whatever their depth.
function readTwinsReachedFrom(node) {
  const reached = new Set();
  const seen = new Set();
  const pending = [...refsIn(node)];

  while (pending.length) {
    const ref = pending.pop();

    if (!seen.has(ref)) {
      seen.add(ref);
      if (WRITE_OF.has(ref)) reached.add(ref);
      pending.push(...refsIn(resolveLocalRef(ref)));
    }
  }

  return [...reached];
}

function checkRequestBody(body, trail) {
  for (const ref of readTwinsReachedFrom(body)) {
    errors.push(
      `request body at ${trail} reaches the read shape ${ref}, not its write twin ${WRITE_OF.get(ref)}`,
    );
  }
}

for (const [path, item] of Object.entries(doc?.paths ?? {})) {
  for (const [method, op] of Object.entries(item ?? {})) {
    if (op && typeof op === 'object' && op.requestBody) {
      checkRequestBody(op.requestBody, `#/paths/${path}/${method}/requestBody`);
    }
  }
}
for (const [name, body] of Object.entries(
  doc?.components?.requestBodies ?? {},
)) {
  checkRequestBody(body, `#/components/requestBodies/${name}`);
}

const pathCount = Object.keys(doc?.paths ?? {}).length;
const schemaCount = Object.keys(doc?.components?.schemas ?? {}).length;

if (errors.length) {
  console.error(`✗ openapi.yaml invalid (${errors.length} issue(s)):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `✓ openapi.yaml parsed — ${pathCount} path(s), ${schemaCount} schema(s), `
    + `${refCount} $ref(s) all resolved, ${exampleCount} example(s) valid`,
);
