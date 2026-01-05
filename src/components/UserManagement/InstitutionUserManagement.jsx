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

        {/*  MOBILE: Cards */}
        <div className="grid gap-3 sm:hidden">
          {users.map((u, i) => (
            <div key={i} className="p-4 bg-white border border-gray-200 shadow-sm rounded-xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-secondary">{u.name}</p>
                  <p className="mt-1 text-xs break-all text-tertiary">{u.email}</p>
                </div>

                <div className="flex items-center gap-2">
                  <StatusPill status={u.status} />

                  {/* Actions menu */}
                  <div className="relative" ref={(el) => (actionRefs.current[i] = el)}>
                    <button type="button" onClick={() => setActionIndex(actionIndex === i ? null : i)} className="p-1">
                      <img src="/Dashboard/movesVertical.svg" className="inline w-5 h-5" />
                    </button>

                    {actionIndex === i && (
                      <div className="absolute right-0 z-20 text-sm text-left bg-white border rounded-lg shadow w-36 top-8">
                        <button
                          type="button"
                          className="w-full px-3 py-2 text-left text-red-600 hover:bg-gray-100"
                          onClick={() => {
                            setDeactivateUser(u);
                            setActionIndex(null);
                          }}
                        >
                          Deactivate
                        </button>

                        <button
                          type="button"
                          className="w-full px-3 py-2 text-left whitespace-nowrap hover:bg-gray-100"
                          onClick={() => {
                            setResetPassword(true);
                            setActionIndex(null);
                          }}
                        >
                          Reset Password
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Role</span>
                  <span className="text-right text-tertiary">{u.role}</span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Status</span>
                  <span className="text-right text-tertiary">{u.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ TABLET + DESKTOP: Table (current UI preserved) */}
        <div className="hidden sm:block">
          <div className="overflow-visible border rounded-xl">
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[780px] text-sm text-left">
                <thead className="border-b bg-tertiary/10 text-secondary">
                  <tr>
                    <th className="p-3 font-semibold whitespace-nowrap">Name</th>
                    <th className="p-3 font-semibold whitespace-nowrap">Email</th>
                    <th className="p-3 font-semibold whitespace-nowrap">Role</th>
                    <th className="p-3 font-semibold whitespace-nowrap">Status</th>
                    <th className="p-3 font-semibold text-right whitespace-nowrap">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((u, i) => (
                    <tr key={u.id ?? `${u.email}-${i}`} className="border-b last:border-none">
                      <td className="p-3 text-tertiary whitespace-nowrap">{u.name}</td>
                      <td className="p-3 text-tertiary whitespace-nowrap">{u.email}</td>
                      <td className="p-3 text-tertiary whitespace-nowrap">{u.role}</td>
                      <td className="p-3 whitespace-nowrap">
                        <StatusPill status={u.status} />
                      </td>

                      <td
                        className="relative p-3 text-right whitespace-nowrap"
                        ref={(el) => (actionRefs.current[i] = el)}
                      >
                        <button
                          type="button"
                          className="inline-flex items-center justify-center p-2 rounded hover:bg-slate-100"
                          onClick={() => setActionIndex(actionIndex === i ? null : i)}
                          aria-haspopup="menu"
                          aria-expanded={actionIndex === i}
                          aria-label="Open actions"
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
                              role="menuitem"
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
                              role="menuitem"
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

                  {!users?.length && (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-tertiary">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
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
