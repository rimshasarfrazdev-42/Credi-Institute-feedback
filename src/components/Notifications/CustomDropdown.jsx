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
        <span className='text-secondary'>{value || placeholder}</span>
        <ChevronDown className="w-4 h-4 text-tertiary" />
      </div>
      {open && (
        <div className="absolute z-40 w-full mt-1 overflow-hidden bg-white border rounded-lg shadow-lg border-slate-200">
          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className="px-3 py-2 text-sm cursor-pointer text-secondary hover:bg-slate-100"
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
