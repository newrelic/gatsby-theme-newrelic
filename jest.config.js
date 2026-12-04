module.exports = {
  transform: {
    '^.+\\.js$': '<rootDir>/jest-preprocess.js',
  },
  testPathIgnorePatterns: ['node_modules', '\\.cache/'],
  globals: {
    __PATH_PREFIX__: '',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(gatsby|gatsby-plugin-mdx|gatsby-link|gatsby-script|@mdx-js/react)/)',
  ],
  setupFiles: ['<rootDir>/loadershim.js', 'jest-localstorage-mock'],
  setupFilesAfterEnv: ['<rootDir>/setup-test-env.js'],
  moduleNameMapper: {
    '^gatsby-page-utils/(.*)$': `gatsby-page-utils/dist/$1`,
    '^gatsby-core-utils/(.*)$': `gatsby-core-utils/dist/$1`,
  },
};
