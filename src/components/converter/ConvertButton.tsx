interface Props {
  loading: boolean;
  handleConvert: () => Promise<void>;
}

export default function ConvertButton({
  loading,
  handleConvert
}: Props) {
  return (
    <button
      className="btn btn-primary w-100 py-3"
      disabled={loading}
      onClick={handleConvert}
    >
      {loading ? (
        <>
          <span className="spinner-border spinner-border-sm me-2" />
          Converting...
        </>
      ) : (
        <>
          <i className="bi bi-currency-exchange me-2"></i>
          Convert
        </>
      )}
    </button>
  );
}