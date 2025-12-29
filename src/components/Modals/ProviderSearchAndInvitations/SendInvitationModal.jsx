import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import useClickOutside from '../../../hooks/useClickOutside';
export default function SendInvitationModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  const [accessTypeOpen, setAccessTypeOpen] = useState(false);
  const [expiryOpen, setExpiryOpen] = useState(false);
  const [accessType, setAccessType] = useState('');
  const [expiry, setExpiry] = useState('Custom');
  const accessOptions = ['View Only', 'View + Download'];
  const expiryOptions = ['7 Days', '30 Days', '60 Days', 'Custom'];
  const modalRef = useRef(null);
  useClickOutside(modalRef, onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-secondary/80 "></div>
      <div ref={modalRef} className="relative bg-white rounded-xl shadow-xl w-full max-w-lg px-4 py-2 overflow-y-auto">
        <h2 className="text-xl font-semibold text-secondary">Invite Provider</h2>
        <div className="mt-1">
          <label className="text-sm font-medium text-secondary">Provider Email</label>
          <input
            type="email"
            placeholder="you@hospital.org"
            className="mt-1 w-full border border-tertiary/30 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
          />
        </div>
        <div className="mt-2">
          <label className="text-sm font-medium text-secondary">Access Type</label>
          <div
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm flex justify-between items-center cursor-pointer"
            onClick={() => setAccessTypeOpen(!accessTypeOpen)}
          >
            <span className="text-secondary">{accessType || 'Select access type'}</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          {accessTypeOpen && (
            <div className="border border-tertiary/30 rounded-lg mt-1 bg-white shadow-md overflow-hidden">
              {accessOptions.map((opt) => (
                <div
                  key={opt}
                  className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setAccessType(opt);
                    setAccessTypeOpen(false);
                  }}
                >
                  {opt}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="mt-2">
          <label className="text-sm font-medium text-secondary">Purpose of Access</label>
          <input
            type="text"
            placeholder="Credentialing for..."
            className="mt-1 w-full border border-tertiary/30 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
          />
        </div>
        <div className="mt-2">
          <label className="text-sm font-medium text-secondary">Access Expiry</label>
          <div
            className="mt-1 w-full border border-tertiary/30 rounded-lg px-3 py-2 text-sm flex justify-between items-center cursor-pointer"
            onClick={() => setExpiryOpen(!expiryOpen)}
          >
            <span className="text-secondary">{expiry}</span>
            <ChevronDown className="w-4 h-4 text-tertiary" />
          </div>
          {expiryOpen && (
            <div className="border border-tertiary/30 rounded-lg mt-1 bg-white shadow-md overflow-hidden">
              {expiryOptions.map((opt) => (
                <div
                  key={opt}
                  className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setExpiry(opt);
                    setExpiryOpen(false);
                  }}
                >
                  {opt}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="mt-3 flex items-start gap-2">
          <input type="checkbox" className="mt-1" />
          <p className="text-xs text-secondary leading-4">
            I confirm that this access request is for legitimate credentialing purposes in compliance with CrediSync
            Terms & Privacy Policy.
          </p>
        </div>
        <div className="mt-3 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-md border border-tertiary/40 text-tertiary bg-white hover:bg-gray-50"
          >
            Cancel
          </button>
          <button onClick={onClose} className="flex-1  py-2 rounded-md bg-primary text-white hover:bg-primary/95">
            Send Invitation
          </button>
        </div>
      </div>
    </div>
  );
}
