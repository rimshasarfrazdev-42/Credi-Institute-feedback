import { useRef } from "react";
import useClickOutside from "../../../hooks/useClickOutside";
export function DeactivateModal({ user, onClose, onConfirm }) {
  const modalRef = useRef(null);
  useClickOutside(modalRef, onClose);
  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-secondary/80 "></div>
      <div ref={modalRef} className="relative bg-white w-full max-w-md rounded-xl p-4">
        <h3 className="text-xl font-semibold">Deactivate User</h3>
        <p className="text-sm text-tertiary mb-4">
          Are you sure you want to deactivate <span className="font-semibold">{user.name}</span>?
        </p>
        <div className="flex gap-2 mb-4 bg-red-100 border-red-300 border text-red-500 text-xs p-3 rounded-lg items-start">
          <div>This user will no longer be able to access the institution portal. You can reactivate this user at any time.</div>
        </div>
        <div className="flex gap-3 font-semibold">
          <button onClick={onClose} className="flex-1  rounded-md py-2 text-sm text-tertiary border border-black">
            Cancel
          </button>
          <button onClick={onConfirm} className="flex-1 bg-red-500 text-white rounded-md py-2 text-sm">
            Deactivate User
          </button>
        </div>
      </div>
    </div>
  );
}