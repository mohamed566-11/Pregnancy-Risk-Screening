/**
 * InputCard Component
 * Premium reusable card component with glassmorphism design and custom icons.
 * Each card has its own gradient accent, icon, and smooth animations.
 */

import PropTypes from 'prop-types';
import { getFieldIcon } from './icons';
import { translations as allTranslations } from '../translations';

/**
 * InputCard - A premium styled card component for form inputs
 */
function InputCard({
  id,
  label,
  helperText,
  colorVariant,
  value,
  onChange,
  type = 'number',
  inputProps = {},
  lang = 'en'
}) {
  const IconComponent = getFieldIcon(id);
  const t = allTranslations[lang].ui;

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    onChange(id, newValue);
  };

  const handleToggle = (selectedValue) => {
    onChange(id, selectedValue);
  };

  return (
    <div className={`input-card input-card--${colorVariant}`}>
      <div className="input-card__label-wrapper">
        <IconComponent />
        <label className="input-card__label" htmlFor={id}>
          {label}
        </label>
      </div>

      {type === 'number' ? (
        <div className="input-card__input-wrapper">
          <input
            type="number"
            id={id}
            name={id}
            className="input-card__input"
            value={value}
            onChange={handleInputChange}
            autoComplete="off"
            {...inputProps}
          />
        </div>
      ) : (
        <div className="input-card__toggle">
          <button
            type="button"
            className={`toggle-option ${value === 0 ? 'toggle-option--no toggle-option--selected' : ''}`}
            onClick={() => handleToggle(0)}
            aria-pressed={value === 0}
          >
            <span>{t.no}</span>
          </button>
          <button
            type="button"
            className={`toggle-option ${value === 1 ? 'toggle-option--yes toggle-option--selected' : ''}`}
            onClick={() => handleToggle(1)}
            aria-pressed={value === 1}
          >
            <span>{t.yes}</span>
          </button>
        </div>
      )}

      <span className="input-card__helper">{helperText}</span>
    </div>
  );
}

InputCard.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  helperText: PropTypes.string.isRequired,
  colorVariant: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  type: PropTypes.oneOf(['number', 'toggle']),
  inputProps: PropTypes.object,
  lang: PropTypes.string
};

export default InputCard;
