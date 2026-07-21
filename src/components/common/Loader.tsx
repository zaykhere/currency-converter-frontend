interface Props {
  text?: string;
}

export default function Loader({
  text = "Loading..."
}: Props) {
  return (
    <div className="text-center py-5">

      <div
        className="spinner-border text-primary"
        role="status"
      />

      <p className="mt-3 text-secondary">
        {text}
      </p>

    </div>
  );
}