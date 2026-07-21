import Select from "react-select";
import type { CurrencyMap } from "../../types/currency";

interface Props {
  currencies: CurrencyMap;

  value: string;

  onChange: (value: string) => void;

  label: string;
}

export default function CurrencySelect({
  currencies,
  value,
  onChange,
  label,
}: Props) {
  const options = Object.values(currencies)
    .sort((a, b) =>
      a.code.localeCompare(b.code)
    )
    .map((currency) => ({
      value: currency.code,

      label: `${currency.code} — ${currency.name}`,
    }));

  return (
    <div>

      <label className="form-label fw-semibold">

        {label}

      </label>

      <Select
        value={
          options.find(
            (x) => x.value === value
          ) ?? null
        }

        options={options}

        isSearchable

        placeholder="Select currency"

        onChange={(option) =>
          option &&
          onChange(option.value)
        }
      />

    </div>
  );
}