import type {
  ConversionResult,
  HistoricalConversionResult,
} from "../../types/currency";

type Props = {
  result:
  | ConversionResult
  | HistoricalConversionResult
  | null;
};

export default function ResultCard({
  result,
}: Props) {
  if (!result) return null;

  return (
    <div className="card mt-4">

      <div className="card-body">

        <h4 className="fw-bold">

          {result.amount} {result.from}

        </h4>

        <h2 className="text-primary fw-bold my-3">

          {result.convertedAmount} {result.to}

        </h2>

        <hr />

        <div className="d-flex justify-content-between">

          <span>Exchange Rate</span>

          <strong>{result.rate}</strong>

        </div>

        {"date" in result && (

          <>

            <hr />

            <div className="d-flex justify-content-between">

              <span>Date</span>

              <strong>{result.date}</strong>

            </div>

          </>

        )}

      </div>

    </div>
  );
}