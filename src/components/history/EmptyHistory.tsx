import { Link } from "react-router-dom";

export default function EmptyHistory() {
  return (
    <div className="card text-center p-5">

      <i
        className="bi bi-clock-history text-secondary"
        style={{ fontSize: "4rem" }}
      />

      <h3 className="mt-3">
        No History Yet
      </h3>

      <p className="text-secondary">
        Your currency conversions will appear here.
      </p>

      <Link
        to="/"
        className="btn btn-primary mt-3"
      >
        Convert Currency
      </Link>

    </div>
  );
}