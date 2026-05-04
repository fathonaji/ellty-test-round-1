import { type KeyboardEvent, useId } from "react";

type CheckboxRowProps = {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange: (checked: boolean) => void;
};

export function CheckboxRow({
  checked,
  disabled = false,
  label,
  onChange,
}: CheckboxRowProps) {
  const id = useId();

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      onChange(!checked);
    }
  };

  return (
    <label className="checkbox-row" htmlFor={id}>
      <span className="checkbox-row__label">{label}</span>
      <span className="checkbox">
        <input
          checked={checked}
          className="checkbox__input"
          disabled={disabled}
          id={id}
          onChange={(event) => onChange(event.target.checked)}
          onKeyDown={handleKeyDown}
          type="checkbox"
        />
        <span className="checkbox__control" aria-hidden="true">
          <svg
            className="checkbox__tick"
            fill="none"
            viewBox="0 0 17 12"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 6.5L6.3 11L16 1"
              pathLength="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </label>
  );
}
