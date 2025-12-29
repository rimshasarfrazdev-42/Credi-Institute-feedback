import { ChevronDown } from 'lucide-react';
import { useRef, useState } from 'react';
import useClickOutside from '../../../hooks/useClickOutside';
export function InviteUserModal({ onClose }) {
  const roles = ['Admin', 'Credentialing Officer', 'Recruiter', 'Viewer'];
  const modalRef = useRef(null);
  useClickOutside(modalRef, onClose);
  const [role, setRole] = useState('');
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 ">
      <div className="absolute inset-0 bg-secondary/80 "></div>
      <div ref={modalRef} className="relative bg-white w-full max-w-md rounded-xl p-4  overflow-y-auto">
        <h3 className="text-lg font-semibold mb-2">Invite New User</h3>
        <label className="text-sm font-medium text-subtext ">First Name</label>
        <input className="w-full border rounded-lg px-3 py-2 text-sm mb-2 mt-1.5 outline-none focus:ring-2 focus:ring-primary" placeholder="Enter first name" />
        <label className="text-sm font-medium text-subtext">Last Name</label>
        <input className="w-full border rounded-lg px-3 py-2 text-sm mb-2 mt-1.5 outline-none focus:ring-2 focus:ring-primary" placeholder="Enter last name" />
        <label className="text-sm font-medium text-subtext">Email</label>
        <input className="w-full border rounded-lg px-3 py-2 text-sm mb-2 mt-1.5 outline-none focus:ring-2 focus:ring-primary" placeholder="you@hospital.org" />
        <label className="text-sm font-medium text-subtext">Role</label>
        <div className="mb-3 mt-1.5 ">
          <div
            className="border rounded-lg px-3 py-2 flex justify-between items-center cursor-pointer text-sm"
            onClick={() => setOpen(!open)}
          >
            <span>{role || 'Select role'}</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          {open && (
            <div className="border rounded-lg mt-1 shadow bg-white">
              {roles.map((r) => (
                <div
                  key={r}
                  className="px-3 py-1 text-sm hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setRole(r);
                    setOpen(false);
                  }}
                >
                  {r}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex gap-2 bg-primary/10 text-xs text-primary p-3 rounded-lg mb-3 items-start">
          <img src="/UserManagement/mail.svg" alt="mail" />
          <div>An invitation email will be sent to the user with instructions to set up their account.</div>
        </div>
        <div className="flex gap-3 ">
          <button onClick={onClose} className="flex-1 border border-black rounded-lg py-2 text-sm text-tertiary">
            Cancel
          </button>
          <button onClick={onClose} className="flex-1 bg-primary text-white rounded-lg py-2 text-sm">
            Invite User
          </button>
        </div>
      </div>
    </div>
  );
}
