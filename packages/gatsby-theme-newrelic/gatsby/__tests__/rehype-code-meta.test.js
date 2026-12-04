const rehypeCodeMeta = require('../rehype-code-meta');

const codeBlock = (meta) => ({
  type: 'element',
  tagName: 'code',
  properties: { className: ['language-js'] },
  data: meta && { meta },
  children: [{ type: 'text', value: 'const a = 1;\n' }],
});

const run = (code) => {
  const tree = {
    type: 'root',
    children: [{ type: 'element', tagName: 'pre', children: [code] }],
  };

  rehypeCodeMeta()(tree);

  return code.properties;
};

test('turns fence meta into props like MDX 1 did', () => {
  expect(
    run(codeBlock('lineNumbers=true  copyable=false animate fileName=a=b.js'))
  ).toEqual({
    className: ['language-js'],
    lineNumbers: 'true',
    copyable: 'false',
    animate: true,
    fileName: 'a=b.js',
  });
});

test('leaves code without meta untouched', () => {
  expect(run(codeBlock())).toEqual({ className: ['language-js'] });
});
