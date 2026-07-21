interface Props {
  checked: boolean;

  onChange(value: boolean): void;
}

export default function HistoricalToggle({
  checked,
  onChange,
}: Props) {
  return (
    <div className="form-check form-switch my-4">

      <input
        className="form-check-input"
        type="checkbox"
        checked={checked}
        onChange={(e) =>
          onChange(e.target.checked)
        }
      />

      <label className="form-check-label">

        Historical Conversion

      </label>

    </div>
  );
}