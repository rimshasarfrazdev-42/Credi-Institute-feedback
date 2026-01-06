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
      <div ref={modalRef}  className="relative w-full max-w-lg p-6 bg-white shadow-xl rounded-xl">
        <h3 className="text-xl font-semibold text-secondary">Request Access</h3>
        <p className="mt-1 mb-6 text-sm text-tertiary">
          Request access to view credentials for{' '}
          <span className="font-semibold">{providerName || 'this provider'}</span>
        </p>
        <div className="mb-5">
          <label className="text-lg font-medium text-subtext">Access Type</label>
          <div
            className="flex items-center justify-between w-full px-3 py-2 mt-1 text-sm border rounded-lg cursor-pointer border-tertiary/30 text-tertiary"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span className='text-tertiary'>{selectedAccess || 'Select access type'}</span>
            <ChevronDown className="w-4 h-4 text-tertiary" />
          </div>

          {dropdownOpen && (
            <div className="mt-1 overflow-hidden bg-white border rounded-lg shadow-md border-tertiary/30 text-secondary">
              {accessOptions.map((opt) => (
                <div
                  key={opt}
                  className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100"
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
            className="w-full px-3 py-2 mt-1 text-sm border rounded-lg outline-none border-tertiary/30 focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="flex justify-between gap-4 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-white border rounded-md border-secondary text-tertiary hover:bg-gray-100"
          >
            Cancel
          </button>
          <button onClick={onClose} className="flex-1 px-4 py-2 text-white rounded-md bg-primary hover:bg-primary/95">
            Send Request
          </button>
        </div>
      </div>
    </div>
  );
}
