import { Eye, EyeOff } from "lucide-react";

export default function PasswordField({
  label,
  name,
  placeholder,
  value,
  onChange,
  error,
  show,
  onToggleShow,
}) {
  return (
    <div>
      <label className="block mb-1 lg:text-[18px] text-[14px] font-medium text-secondary">{label}</label>

      <div className="relative">
        <input
          name={name}
          type={show ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full p-2.5 pr-11 border rounded-md focus:ring-2 focus:outline-none ${
            error ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-primary"
          }`}
        />

        <button
          type="button"
          onClick={onToggleShow}
          className="absolute -translate-y-1/2 right-3 top-1/2 text-slate-500 hover:text-slate-700"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>

      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </div>
  );
}
