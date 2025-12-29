import { useRef } from 'react';
import useClickOutside from '../../hooks/useClickOutside';
export default function ReportActionsMenu({ open, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  if (!open) return null;
  return (
    <div ref={ref} className="absolute right-10 -mt-12 w-44 bg-white border rounded-lg shadow-md text-sm">
      <div className="px-4 py-2 flex gap-2 hover:bg-gray-100 cursor-pointer">
        <img src="/ReportsAndExports/download.svg" alt="download" />
        Download
      </div>
    </div>
  );
}
