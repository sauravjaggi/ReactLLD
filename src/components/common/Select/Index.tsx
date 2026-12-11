import { useId, useState } from "react";
import "./index.scss";

export interface Option {
  label: string;
  value: string;
}

interface SelectProps {
  options: Option[];
  value: string | string[];
  handleChange: (value: string | string[]) => void;
  isMulti?: boolean;
}

const CustomSelect = ({
  options,
  value,
  handleChange,
  isMulti,
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const optionsId = useId();

  if (isMulti) {
    const selectedValues = Array.isArray(value) ? value : [];

    return (
      <div className="select-container">
        <button
          type="button"
          className="custom-select custom-select--trigger"
          aria-expanded={isOpen}
          aria-controls={optionsId}
          onClick={() => setIsOpen((open) => !open)}
        >
          Select options
          <span className="custom-select__arrow" aria-hidden="true" />
        </button>
        <div id={optionsId} className="custom-select__options" hidden={!isOpen}>
          {options.map((option) => (
            <label key={option.value} className="custom-select__option">
              <input
                type="checkbox"
                checked={selectedValues.includes(option.value)}
                onChange={(event) =>
                  handleChange(
                    event.currentTarget.checked
                      ? [...selectedValues, option.value]
                      : selectedValues.filter((item) => item !== option.value),
                  )
                }
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="select-container">
      <select
        id="custom-select"
        className="custom-select"
        value={value}
        onChange={(event) => handleChange(event.currentTarget.value)}
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CustomSelect;
