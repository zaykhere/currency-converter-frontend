interface Props {
  value: number | "";
  onChange: (value: number | "") => void;
}

export default function AmountInput({
  value,
  onChange,
}: Props) {
  return (
    <div className="mb-4">

      <label className="form-label fw-semibold">

        Amount

      </label>

      <input
        type="number"
        className="form-control form-control-lg"
        placeholder="Enter amount"
        min={0}
        value={value}
        onChange={(e) => {
          const value = e.target.value;

          onChange(
            value === ""
              ? ""
              : Number(value)
          );
        }}
      />

    </div>
  );
}