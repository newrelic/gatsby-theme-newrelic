// MDX 2 no longer turns code fence meta into props. This restores the MDX 1
// behavior so ```js lineNumbers=true copyable=false animate``` reaches
// MDXCodeBlock as { lineNumbers: 'true', copyable: 'false', animate: true }.
// Add it to gatsby-plugin-mdx `mdxOptions.rehypePlugins`.
const visit = (node, fn) => {
  fn(node);
  node.children?.forEach((child) => visit(child, fn));
};

const rehypeCodeMeta = () => (tree) => {
  visit(tree, (node) => {
    const meta = node.tagName === 'code' && node.data?.meta;

    if (!meta) {
      return;
    }

    meta
      .split(' ')
      .filter(Boolean)
      .forEach((option) => {
        const [key, ...value] = option.split('=');

        node.properties[key] = value.length ? value.join('=') : true;
      });
  });
};

module.exports = rehypeCodeMeta;
