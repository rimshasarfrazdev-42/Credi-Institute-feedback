import { useState, useRef, useEffect } from 'react';
import useClickOutside from '../../hooks/useClickOutside';
import WelcomeBanner from '../DashBoard/WelcomeBanner';
import { usersSeed } from '../../constants/userManagementData/userData';
import { InviteUserModal } from '../Modals/UserManagement/InviteUsers';
import { DeactivateModal } from '../Modals/UserManagement/DeactivateAccount';
import { ResetPassword } from '../Modals/UserManagement/ResetPassword';

export default function InstitutionUserManagement() {
  const [users, setUsers] = useState(usersSeed);
  const [actionIndex, setActionIndex] = useState(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [deactivateUser, setDeactivateUser] = useState(null);
  const [resetPassword, setResetPassword] = useState(false);

  const actionRefs = useRef({});
  useClickOutside({ current: actionRefs.current[actionIndex] }, () => setActionIndex(null));

  useEffect(() => {
    document.body.style.overflow = inviteOpen || deactivateUser || resetPassword ? 'hidden' : 'auto';
  }, [inviteOpen, deactivateUser, resetPassword]);

  const StatusPill = ({ status }) => (
    <span
      className={`px-3 py-1 rounded-full text-xs ${
        status === 'Active' ? 'bg-green-100 text-green-600 font-medium' : 'bg-[#3741511A]/10 text-subtext font-medium'
      }`}
    >
      {status}
    </span>
  );

  return (
    <>
      <WelcomeBanner
        heading="Institution User Management"
        subHeading="Manage institution users and their access permissions"
        buttonText="Add User"
        openModal={() => setInviteOpen(true)}
      />

      <div className="px-4 py-4 mt-6 bg-white border shadow-sm sm:px-6 rounded-xl">
        <h3 className="text-lg font-semibold">Institution Users</h3>
        <p className="mb-4 text-sm text-tertiary">5 users with portal access</p>
       <div className="overflow-x-auto border sm:mx-0 rounded-xl">

          <div className="min-w-[780px]  sm:px-0">
            <table className="w-full text-sm text-left border-collapse [&_th]:border-0 [&_td]:border-0 px-4 ">
              <thead className="border-b bg-tertiary/10 text-secondary">
                <tr>
                  <th className="px-5 py-3 font-semibold lg:p-3 whitespace-nowrap">Name</th>
                  <th className="px-5 py-3 font-semibold lg:p-3 whitespace-nowrap">Email</th>
                  <th className="px-5 py-3 font-semibold lg:p-3 whitespace-nowrap">Role</th>
                  <th className="px-5 py-3 font-semibold lg:p-3 whitespace-nowrap">Status</th>
                  <th className="px-5 py-3 font-semibold text-right lg:p-3 whitespace-nowrap">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u, i) => (
                  <tr key={u.id ?? `${u.email}-${i}`} className="border-b last:border-none">
                    <td className="px-4 py-2 text-xs text-tertiary whitespace-nowrap lg:px-5 lg:py-3 lg:text-sm">
                      {u.name}
                    </td>

                    <td className="px-4 py-2 text-xs text-tertiary whitespace-nowrap lg:px-5 lg:py-3 lg:text-sm">
                      <span className="block max-w-[320px] truncate">{u.email}</span>
                    </td>

                    <td className="px-4 py-2 text-xs text-tertiary whitespace-nowrap lg:px-5 lg:py-3 lg:text-sm">
                      {u.role}
                    </td>

                    <td className="px-4 py-2 whitespace-nowrap lg:px-5 lg:py-3">
                      <StatusPill status={u.status} />
                    </td>

                    <td
                      className="relative px-3 py-2 text-right whitespace-nowrap lg:px-5 lg:py-3"
                      ref={(el) => (actionRefs.current[i] = el)}
                    >
                      <button
                        type="button"
                        className="inline-flex items-center justify-center p-2 rounded hover:bg-slate-100"
                        onClick={() => setActionIndex(actionIndex === i ? null : i)}
                      >
                        <img src="/Dashboard/movesVertical.svg" className="w-5 h-5" alt="Actions" />
                      </button>

                      {actionIndex === i && (
                        <div
                          role="menu"
                          className="absolute right-0 z-50 mt-2 bg-white border rounded-md shadow-lg top-full w-44 border-slate-200"
                        >
                          <button
                            type="button"
                            className="block w-full px-4 py-2 text-sm text-left text-red-600 hover:bg-slate-100"
                            onClick={() => {
                              setDeactivateUser(u);
                              setActionIndex(null);
                            }}
                          >
                            Deactivate
                          </button>

                          <button
                            type="button"
                            className="block w-full px-4 py-2 text-sm text-left text-secondary hover:bg-slate-100"
                            onClick={() => {
                              setResetPassword(true);
                              setActionIndex(null);
                            }}
                          >
                            Reset Password
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RBAC box (unchanged) */}
        <div className="p-3 mt-4 rounded-lg bg-primary/10 border-primary/30 text-primary">
          <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-primary">
            <img src="/UserManagement/shield-tick.svg" alt="shield_tick" />
            <h4>Role-Based Access Control (RBAC)</h4>
          </div>

          <ul className="px-5 text-xs">
            <li>
              <span className="font-bold">Admin:</span> Full access to all features including user management
            </li>
            <li>
              <span className="font-bold">Credentialing Officer:</span> Can view, invite, and manage provider
              credentials
            </li>
            <li>
              <span className="font-bold">Recruiter:</span> Can search and invite providers, view credentials
            </li>
            <li>
              <span className="font-bold">Viewer:</span> Read-only access to provider information
            </li>
          </ul>
        </div>
      </div>

      {/* Modals */}
      {inviteOpen && <InviteUserModal onClose={() => setInviteOpen(false)} />}

      {deactivateUser && (
        <DeactivateModal
          user={deactivateUser}
          onClose={() => setDeactivateUser(null)}
          onConfirm={() => {
            setUsers((prev) => prev.map((u) => (u.email === deactivateUser.email ? { ...u, status: 'Inactive' } : u)));
            setDeactivateUser(null);
          }}
        />
      )}

      {resetPassword && <ResetPassword onClose={() => setResetPassword(false)} />}
    </>
  );
}
