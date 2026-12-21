import React from 'react';
import LayoutContext from './src/components/LayoutContext';

export const wrapRootElement = ({ element }, pluginOptions) => {
  return (
    <LayoutContext.Provider value={pluginOptions.layout}>
      {element}
    </LayoutContext.Provider>
  );
};

// Mount point for the Portal component (replaces gatsby-plugin-portal)
export const onRenderBody = ({ setPostBodyComponents }) => {
  setPostBodyComponents([<div key="portal" id="portal" />]);
};

export { default as onPreRenderHTML } from './gatsby/on-pre-render-html';
export { default as wrapPageElement } from './gatsby/wrap-page-element';
