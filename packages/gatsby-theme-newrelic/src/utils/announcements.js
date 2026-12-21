// Returns the component for `src/announcements/<name>.mdx` in the site.
// gatsby-plugin-mdx compiles every file in that directory at build time; the
// alias is defined in this theme's gatsby-node.js. `require.context` only
// exists in webpack, so it is called lazily and lives here for tests to mock.
const getAnnouncementContent = (name) => {
  const announcements = require.context(
    'gatsby-theme-newrelic-announcements',
    false,
    /\.mdx$/
  );
  const key = `./${name}.mdx`;

  return announcements.keys().includes(key) ? announcements(key).default : null;
};

export default getAnnouncementContent;
