import { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';

// this used to just be a constant, but it failed to render correctly
// in tests. using a function means it will try for the root again,
// so tests using a `Portal` will render correctly.
const root = () =>
  typeof document === 'undefined' ? null : document.querySelector('#portal');

const noSubscription = () => () => {};

// The server renders no portal, so the hydration render must not either:
// React 18 drops the server HTML and re-renders the page on a mismatch.
// useSyncExternalStore returns the server value only while hydrating, so a
// Portal mounted later (a menu or modal opening) renders in its first commit,
// and refs inside it are set before the parent's effects run.
const useIsHydrated = () =>
  useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  );

const Portal = ({ children, initializer }) => {
  const isHydrated = useIsHydrated();

  useEffect(() => {
    if (root()) {
      initializer?.(root());
    }
  }, [initializer]);

  return isHydrated && root() ? createPortal(children, root()) : null;
};

Portal.propTypes = {
  children: PropTypes.node.isRequired,
  /**
   * Called with the `root` element of the portal.
   * This can be used to set any custom attributes on the portal element.
   * The return value isn't used, it's expected that the function provided
   * will mutate the element.
   */
  initializer: PropTypes.func,
};

export default Portal;
