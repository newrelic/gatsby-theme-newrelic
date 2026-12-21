import React from 'react';
import { screen } from '@testing-library/react';
import { useStaticQuery } from 'gatsby';
import AnnouncementBanner from '../AnnouncementBanner';
import getAnnouncementContent from '../../utils/announcements';
import { renderWithTranslation } from '../../test-utils/renderHelpers';

jest.mock('gatsby', () => ({
  __esModule: true,
  graphql: () => {},
  useStaticQuery: jest.fn(),
}));

jest.mock('../../utils/announcements', () => jest.fn());

const announcement = (name, startDate, endDate) => ({
  parent: { name },
  frontmatter: { startDate, endDate },
});

// Both LocaleProvider and AnnouncementBanner call useStaticQuery
const mockQuery = (announcements) =>
  useStaticQuery.mockReturnValue({
    allLocale: { nodes: [{ locale: 'en', isDefault: true }] },
    allMdx: { nodes: announcements },
  });

beforeEach(() => {
  localStorage.clear();
  localStorage.getItem.mockReturnValue(null);
  getAnnouncementContent.mockReset().mockImplementation((name) => () => (
    <p>Content of {name}</p>
  ));
});

test('renders the compiled MDX of the announcement active today', () => {
  mockQuery([
    announcement('expired', '2020-01-01', '2020-01-31'),
    announcement('current', '2020-02-01', '2999-12-31'),
  ]);

  renderWithTranslation(<AnnouncementBanner />);

  expect(getAnnouncementContent).toHaveBeenCalledWith('current');
  expect(screen.getByText('Content of current')).toBeInTheDocument();
});

test('renders nothing when no announcement is active', () => {
  mockQuery([announcement('expired', '2020-01-01', '2020-01-31')]);

  const { container } = renderWithTranslation(<AnnouncementBanner />);

  expect(getAnnouncementContent).not.toHaveBeenCalled();
  expect(container).toBeEmptyDOMElement();
});
