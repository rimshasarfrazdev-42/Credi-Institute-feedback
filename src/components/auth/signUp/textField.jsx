export default function TextField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  inputMode,
  maxLength,
}) {
  return (
    <div>
      <label className="block mb-1 lg:text-[18px] text-[14px] font-medium text-secondary">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        inputMode={inputMode}
        maxLength={maxLength}
        onChange={onChange}
        className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
          error ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-primary"
        }`}
      />
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </div>
  );
}
