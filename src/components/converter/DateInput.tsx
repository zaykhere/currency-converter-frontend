interface Props {
  value: string;

  onChange(value: string): void;
}

export default function DateInput({
  value,
  onChange,
}: Props) {
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  return (
    <div className="mb-4">

      <label className="form-label">

        Historical Date

      </label>

      <input
        type="date"

        className="form-control"
        value={value}
        max={yesterday}
        onChange={(e) =>
          onChange(e.target.value)
        }
      />

    </div>
  );
}