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
    document.body.style.overflow = inviteOpen ||deactivateUser || resetPassword ? 'hidden' : 'auto';
  }, [inviteOpen,deactivateUser,resetPassword]);
  return (
    <>
      <WelcomeBanner
        heading="Institution User Management"
        subHeading="Manage institution users and their access permissions"
        buttonText="Add User"
        openModal={() => setInviteOpen(true)}
      />
      <div className="bg-white py-4 px-6 rounded-xl border shadow-sm mt-6">
        <h3 className="text-lg font-semibold">Institution Users</h3>
        <p className="text-sm text-tertiary mb-4">5 users with portal access</p>
        <div className="overflow-hidden border rounded-xl">
          <table className="w-full text-sm text-left">
            <thead className="bg-tertiary/10 border-b">
              <tr>
                <th className="p-3 font-semibold">Name</th>
                <th className="p-3 font-semibold">Email</th>
                <th className="p-3 font-semibold">Role</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i} className="border-b">
                  <td className="p-3 text-tertiary ">{u.name}</td>
                  <td className="p-3 text-tertiary">{u.email}</td>
                  <td className="p-3 text-tertiary">{u.role}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${u.status === 'Active' ? 'bg-green-100 text-green-600 font-medium' : 'bg-[#3741511A]/10 text-subtext font-medium'}`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="relative py-3 px-6 text-right" ref={(el) => (actionRefs.current[i] = el)}>
                    <button onClick={() => setActionIndex(actionIndex === i ? null : i)}>
                      <img src="/Dashboard/movesVertical.svg" className="w-5 h-5 inline" />
                    </button>
                    {actionIndex === i && (
                      <div className="absolute right-10 -top-9 w-32 bg-white border rounded-lg shadow text-sm z-20 text-left">
                        <p
                          className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-red-600"
                          onClick={() => {
                            setDeactivateUser(u);
                            setActionIndex(null);
                          }}
                        >
                          Deactivate
                        </p>
                        <p className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                         onClick={() => {
                            setResetPassword(true);
                          }}
                        >Reset Password</p>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-primary/10 border-primary/30 p-3 rounded-lg  mt-4 text-primary">
          <div className="flex gap-2 items-center text-sm font-semibold text-primary mb-2">
            <img src="/UserManagement/shield-tick.svg" alt="shield_tick" />
            <h4>Role-Based Access Control (RBAC)</h4>
          </div>
          <ul className="text-xs px-5 ">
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
