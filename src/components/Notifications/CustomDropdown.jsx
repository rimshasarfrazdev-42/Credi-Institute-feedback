import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import useClickOutside from '../../hooks/useClickOutside';
export default function CustomDropdown({ value, options, placeholder, onChange, className = '' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div
        onClick={() => setOpen((o) => !o)}
        className="w-full border border-slate-200 bg-white rounded-lg px-3 py-2.5 text-sm text-secondary flex items-center justify-between cursor-pointer"
      >
        <span className={value ? 'text-secondary' : 'text-slate-400'}>{value || placeholder}</span>
        <ChevronDown className="w-4 h-4 text-slate-400" />
      </div>
      {open && (
        <div className="absolute z-40 mt-1 w-full rounded-lg border border-slate-200 bg-white shadow-lg overflow-hidden">
          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className="px-3 py-2 text-sm text-secondary hover:bg-slate-100 cursor-pointer"
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
