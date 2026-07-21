interface Props {
  onClick(): void;
}

export default function SwapButton({
  onClick,
}: Props) {
  return (
    <div className="text-center my-3">

      <button
        type="button"
        onClick={onClick}
        className="btn btn-light rounded-circle shadow"
        style={{
          width: 55,
          height: 55,
        }}
      >
        <i className="bi bi-arrow-down-up fs-4"></i>
      </button>

    </div>
  );
}