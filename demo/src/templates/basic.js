import { graphql } from 'gatsby';
// gatsby-plugin-mdx compiles the JSX in a `?__contentFilePath=` template
// before Babel runs, so Emotion's `css` prop only works in imported files.
import BasicTemplate from '../components/BasicTemplate';

export const pageQuery = graphql`
  query ($id: String!) {
    mdx(id: { eq: $id }) {
      tableOfContents(maxDepth: 2)
      frontmatter {
        title
      }
      fields {
        fileRelativePath
      }
      relatedResources {
        title
        url
      }
    }
  }
`;

export default BasicTemplate;
