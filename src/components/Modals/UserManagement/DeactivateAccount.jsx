import { useRef } from "react";
import useClickOutside from "../../../hooks/useClickOutside";
export function DeactivateModal({ user, onClose, onConfirm }) {
  const modalRef = useRef(null);
  useClickOutside(modalRef, onClose);
  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-secondary/80 "></div>
      <div ref={modalRef} className="relative w-full max-w-md p-4 bg-white rounded-xl">
        <h3 className="text-xl font-semibold">Deactivate User</h3>
        <p className="mb-4 text-sm text-tertiary">
          Are you sure you want to deactivate <span className="font-semibold">{user.name}</span>?
        </p>
        <div className="flex items-start gap-2 p-3 mb-4 text-xs text-red-500 bg-red-100 border border-red-300 rounded-lg">
          <div>This user will no longer be able to access the institution portal. You can reactivate this user at any time.</div>
        </div>
        <div className="flex gap-3 font-semibold">
          <button onClick={onClose} className="flex-1 py-2 text-sm border rounded-md text-tertiary">
            Cancel
          </button>
          <button onClick={onConfirm} className="flex-1 py-2 text-sm text-white bg-red-500 rounded-md">
            Deactivate User
          </button>
        </div>
      </div>
    </div>
  );
}