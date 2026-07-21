interface Props {
  value: string;
  onChange(value: string): void;
}

export default function SearchBox({
  value,
  onChange,
}: Props) {
  return (
    <div className="mb-4">

      <input
        className="form-control form-control-lg"
        placeholder="Search USD, EUR..."
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
      />

    </div>
  );
}