/**
 * @jest-environment jsdom
 */
import { jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import FiltersProvider from '../src/components/FiltersProvider.jsx';
import DateRangeFilter from '../src/components/filters/DateRangeFilter.jsx';
import ValueBadge from '../src/components/ValueBadge.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe('accessible names of the filter controls', () => {
  test('every control of the date range filter has a name', () => {
    render(
      <IntlProvider locale="en">
        <FiltersProvider
          filters={[{ name: 'createdAt', type: 'dateRange' }]}
          onSubmit={() => {}}
        >
          <DateRangeFilter name="createdAt" shownDate="2026-12-15T12:00:00" />
        </FiltersProvider>
      </IntlProvider>,
    );

    [
      ['textbox', 'Start date'],
      ['textbox', 'End date'],
      ['combobox', 'Month'],
      ['combobox', 'Year'],
      ['button', 'Previous month'],
      ['button', 'Next month'],
      ['button', 'Monday, December 7th, 2026'],
    ].forEach(([role, name]) => {
      expect(screen.getByRole(role, { name })).toBeTruthy();
    });
  });

  test('a value badge is named by its value and what it does', () => {
    const onRemove = jest.fn();

    render(
      <IntlProvider locale="en">
        <ValueBadge label="Jazz" title="Keywords" onRemove={onRemove} />
      </IntlProvider>,
    );

    const badge = screen.getByRole('button', {
      name: 'Jazz, Remove filter (Keywords)',
    });
    // Another title would be read as well, as a description
    expect(badge.title).toBe('Jazz, Remove filter (Keywords)');

    fireEvent.click(badge);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
