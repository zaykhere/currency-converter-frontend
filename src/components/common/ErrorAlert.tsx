interface Props {
  message: string;
}

export default function ErrorAlert({
  message,
}: Props) {
  if (!message) return null;

  return (
    <div className="alert alert-danger rounded-4">

      <div className="d-flex">

        <i className="bi bi-exclamation-triangle-fill me-2"></i>

        <div>{message}</div>

      </div>

    </div>
  );
}