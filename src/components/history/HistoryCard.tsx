import type { HistoryItem } from "../../types/history";
import { formatDate } from "../../utils/format";

interface Props {
  item: HistoryItem;

  onDelete(): void;
}

export default function HistoryCard({
  item,
  onDelete,
}: Props) {
  return (
    <div className="card mb-3">

      <div className="card-body">

        <div className="d-flex justify-content-between">

          <div>

            <h5>

              {item.from}

              <i className="bi bi-arrow-right mx-2"></i>

              {item.to}

            </h5>

            <small className="text-secondary">
              {formatDate(item.timestamp)}
            </small>

          </div>

          {item.historical && (
            <span className="badge bg-warning text-dark">
              Historical
            </span>
          )}

        </div>

        <hr />

        <div className="row">

          <div className="col">

            <div className="text-secondary">
              Amount
            </div>

            <strong>
              {item.amount} {item.from}
            </strong>

          </div>

          <div className="col">

            <div className="text-secondary">
              Converted
            </div>

            <strong>
              {item.convertedAmount} {item.to}
            </strong>

          </div>

        </div>

        <div className="mt-3">

          <small className="text-secondary">
            Rate:
          </small>

          <strong className="ms-2">
            {item.rate}
          </strong>

        </div>

        {item.date && (
          <div className="mt-2">

            <small className="text-secondary">
              Historical Date:
            </small>

            <strong className="ms-2">
              {item.date}
            </strong>

          </div>
        )}

        <div className="d-flex gap-2 mt-4">

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={onDelete}
          >
            <i className="bi bi-trash"></i>
          </button>

        </div>

      </div>
    </div>
  );
}