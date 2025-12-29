import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import useClickOutside from '../../../hooks/useClickOutside';
export default function RequestAccessModal({ isOpen, onClose, providerName }) {
  if (!isOpen) return null;
  const [selectedAccess, setSelectedAccess] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const accessOptions = ['View Only', 'View + Download'];
    const modalRef = useRef(null);
  useClickOutside(modalRef, onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-secondary/80 "></div>
      <div ref={modalRef}  className="relative bg-white rounded-xl shadow-xl p-6 w-full max-w-lg">
        <h3 className="text-xl font-semibold text-secondary">Request Access</h3>
        <p className="text-sm text-tertiary mt-1 mb-6">
          Request access to view credentials for{' '}
          <span className="font-semibold">{providerName || 'this provider'}</span>
        </p>
        <div className="mb-5">
          <label className="text-lg font-medium text-subtext">Access Type</label>
          <div
            className="mt-1 w-full border border-tertiary/30 rounded-lg px-3 py-2 text-sm text-tertiary flex items-center justify-between cursor-pointer"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span className='text-secondary'>{selectedAccess || 'Select access type'}</span>
            <ChevronDown className="w-4 h-4 text-tertiary" />
          </div>

          {dropdownOpen && (
            <div className="border border-tertiary/30 rounded-lg mt-1 bg-white shadow-md text-secondary overflow-hidden">
              {accessOptions.map((opt) => (
                <div
                  key={opt}
                  className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSelectedAccess(opt);
                    setDropdownOpen(false);
                  }}
                >
                  {opt}
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          <label className="text-lg font-medium text-subtext">Purpose</label>
          <input
            type="text"
            placeholder="Credentialing for..."
            className="mt-1 w-full border border-tertiary/30 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="flex justify-between mt-6 gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-md border border-secondary text-tertiary bg-white hover:bg-gray-100"
          >
            Cancel
          </button>
          <button onClick={onClose} className="flex-1 px-4 py-2 rounded-md bg-primary text-white hover:bg-primary/95">
            Send Request
          </button>
        </div>
      </div>
    </div>
  );
}
