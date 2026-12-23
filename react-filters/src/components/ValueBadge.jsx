import classNames from 'classnames';
import { defineMessages, useIntl } from 'react-intl';
import { getLocaleValue } from '@openagenda/intl';

const messages = defineMessages({
  removeFilter: {
    id: 'ReactFilters.ValueBadge.removeFilter',
    defaultMessage: 'Remove filter',
  },
  removeFilterWithTitle: {
    id: 'ReactFilters.ValueBadge.removeFilterWithTitle',
    defaultMessage: 'Remove filter ({title})',
  },
});

export default function ValueBadge({ label, title, onRemove, disabled }) {
  const intl = useIntl();

  const titleLabel = title?.length
    ? intl.formatMessage(messages.removeFilterWithTitle, { title })
    : intl.formatMessage(messages.removeFilter);

  const valueLabel = getLocaleValue(label, intl.locale);

  // What the button does: a title alone is not read by most screen readers. The
  // same in both, or the title is read as well, as a description.
  const name = [valueLabel, titleLabel].filter(Boolean).join(', ');

  return (
    <button
      type="button"
      title={name}
      aria-label={name}
      className={classNames(
        'btn badge badge-pill badge-info margin-right-xs oa-filters-value-badge',
        { disabled },
      )}
      // disabled={disabled}
      onClick={onRemove}
    >
      {valueLabel}
      &nbsp;
      <i className="fa fa-times" aria-hidden="true" />
    </button>
  );
}
