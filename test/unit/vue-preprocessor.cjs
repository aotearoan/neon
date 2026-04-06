const inner = require('@vue/vue3-jest');
const convert = require('convert-source-map');
const typescript = require('typescript');

module.exports = {
  getCacheKey: inner.getCacheKey,

  process(src, filename, config) {
    const r = inner.process(src, filename, config);

    // @vue/vue3-jest v29 passes `{ tsconfig }` (object-wrapped) instead of
    // `tsconfig` directly to TypeScript's transpileModule for template compilation.
    // TypeScript 6.0 changed its default to preserve ESM when no compilerOptions
    // are provided, so template code now contains ESM import/export statements
    // that Jest cannot evaluate as CommonJS.
    //
    // Re-transpile to CommonJS when ESM syntax is present in the output.
    if (/^(?:import |export )/m.test(r.code)) {
      const transpiled = typescript.transpileModule(r.code, {
        compilerOptions: {
          module: typescript.ModuleKind.CommonJS,
          target: typescript.ScriptTarget.ES2020,
        },
      });
      r.code = transpiled.outputText;

      // generate-code.js checks for `exports.render = render;` to add
      // `exports.default = {...exports.default, render}`, but that check ran
      // before our re-transpile when the template was still ESM. Wire up the
      // render function now if it wasn't already attached.
      if (
        r.code.includes('exports.render = render') &&
        !r.code.includes('exports.default = {...exports.default, render}')
      ) {
        r.code += '\nexports.default = {...exports.default, render};';
      }
    }

    const map = typeof r.map === 'string' ? JSON.parse(r.map) : r.map;
    const comment = convert.fromObject(map).toComment();
    r.code = `${r.code}\n\n${comment}`;
    return r;
  },
};