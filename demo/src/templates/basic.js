import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { css } from '@emotion/react';
import { graphql } from 'gatsby';
import {
  ContributingGuidelines,
  SEO,
  Layout,
  MarkdownContainer,
  MDX,
  RelatedResources,
  SimpleFeedback,
  TableOfContents,
  ComplexFeedback,
} from '@newrelic/gatsby-theme-newrelic';

// gatsby-plugin-mdx `tableOfContents` is nested; TableOfContents wants a flat list
const flattenToc = (items = []) =>
  items.flatMap((item) => [
    ...(item.url ? [{ id: item.url.replace(/^#/, ''), text: item.title }] : []),
    ...flattenToc(item.items),
  ]);

const BasicTemplate = ({ children, data, location }) => {
  const {
    mdx: { frontmatter, fields, relatedResources, tableOfContents },
  } = data;

  const headings = useMemo(
    () => flattenToc(tableOfContents.items),
    [tableOfContents]
  );

  return (
    <>
      <SEO location={location} title={frontmatter.title} />
      <Layout.Main
        css={css`
          display: grid;
          grid-template-areas:
            'page-title page-tools'
            'content page-tools';
          grid-template-columns: minmax(0, 1fr) 320px;
          grid-column-gap: var(--site-content-padding);

          @media screen and (max-width: 760px) {
            grid-template-areas:
              'page-title'
              'content'
              'page-tools';
            grid-template-columns: minmax(0, 1fr);
          }
        `}
      >
        <h1
          css={css`
            grid-area: page-title;
          `}
        >
          {frontmatter.title}
        </h1>
        <Layout.Content>
          <MarkdownContainer>
            <MDX>{children}</MDX>
          </MarkdownContainer>
        </Layout.Content>

        <Layout.PageTools>
          <TableOfContents
            headings={headings}
            css={css`
              margin-bottom: -1rem;
            `}
          />
          <ComplexFeedback pageTitle={frontmatter.title} />
          <ContributingGuidelines
            fileRelativePath={fields.fileRelativePath}
            pageTitle={frontmatter.title}
          />
          <SimpleFeedback pageTitle="Demo Site" />
          <RelatedResources resources={relatedResources} />
        </Layout.PageTools>
      </Layout.Main>
    </>
  );
};

BasicTemplate.propTypes = {
  children: PropTypes.node,
  data: PropTypes.object.isRequired,
  location: PropTypes.object.isRequired,
};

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
