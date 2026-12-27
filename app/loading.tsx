export default function Loading() {
  return (
    <p className="inline-flex items-center gap-2 text-sm font-extrabold text-teal-deep" role="status">
      <span className="btn-spinner" aria-hidden="true" />
      Loading…
    </p>
  );
}
