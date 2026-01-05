import { useEffect, useRef, useState } from "react";

const OPTIONS = [
  { value: "hospital", label: "Hospital" },
  { value: "clinic", label: "Clinic" },
  { value: "agency", label: "Agency" },
  { value: "credentialing", label: "Credentialing Organization" },
];

export default function InstitutionTypeDropdown({
  value,
  onChange,
  error,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const selected = OPTIONS.find(o => o.value === value);

  // close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <label className="block mb-1 lg:text-[18px] text-[14px] font-medium text-secondary">
        Institution Type
      </label>

      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        className={`w-full p-2.5 text-left rounded-md bg-white border 
          focus:ring-2 focus:outline-none
          ${error
            ? "border-red-500 focus:ring-red-500"
            : "border-gray-300 focus:ring-primary"
          }`}
      >
        {selected ? selected.label : (
          <span className="text-tertiary">Select Institution Type</span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <ul className="absolute z-50 w-full mt-1 overflow-hidden bg-white border border-gray-200 rounded-md shadow-md">
          {OPTIONS.map(option => (
            <li
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className="px-4 py-2 transition-colors cursor-pointer text-secondary hover:bg-primary hover:text-white"
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}
