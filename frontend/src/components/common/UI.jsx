export const Spinner = ({ size = 24 }) => (
  <div
    className="animate-spin rounded-full border-2 border-gray-300 border-t-brand-500"
    style={{ width: size, height: size }}
  />
);

export const Input = ({ label, error, ...props }) => (
  <div className="mb-4">
    {label && <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>}
    <input
      {...props}
      className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-brand-400 ${
        error ? "border-red-400" : "border-gray-300"
      }`}
    />
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

export const Button = ({ children, variant = "primary", loading, className = "", ...props }) => {
  const base = "rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600",
    outline: "border border-brand-500 text-brand-500 hover:bg-brand-50",
    ghost: "text-gray-600 hover:bg-gray-100",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading && <Spinner size={16} />}
      {children}
    </button>
  );
};
