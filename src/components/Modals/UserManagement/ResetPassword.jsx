import { useRef } from 'react';
import useClickOutside from '../../../hooks/useClickOutside';
export function ResetPassword({ onClose }) {
  const modalRef = useRef(null);
  useClickOutside(modalRef, onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 ">
      <div className="absolute inset-0 bg-secondary/80 "></div>
      <div ref={modalRef} className="relative w-full max-w-md p-4 overflow-y-auto bg-white rounded-xl">
        <h3 className="text-lg font-semibold ">Reset Password</h3>
        <div className="mb-3 text-sm text-tertiary">Send a password reset link to jane.smith@hospital.com</div>
        <label className="text-base font-medium text-subtext ">Email</label>
        <input
          className="w-full border rounded-md px-3 py-2 text-sm mb-2 mt-1.5 outline-none focus:ring-2 focus:ring-primary"
          placeholder="admin@hospital.com"
        />
          <div className="flex gap-3 mt-3">
        <button onClick={onClose} className="flex-1 py-2 border rounded-md txt-sm text-tertiary">
          Cancel
        </button>
        <button onClick={onClose} className="flex-1 py-2 text-sm text-white rounded-md bg-primary">
          Send Reset Link
        </button>
      </div>
      </div>
    
    </div>
  );
}
