import { useState } from 'react';
import ChangePasswordForm from './ChangePasswordForm';
import MfaSection from './MfaSection';
import SessionControl from './SessionControl';
import LogoutAllDevicesModal from '../../Modals/Settings/logoutModal';
export default function AccountSecuritySection() {
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [message, setMessage] = useState(null);
  return (
    <div className="bg-white border rounded-xl shadow-sm p-6 space-y-6">
      <ChangePasswordForm
        onSuccess={() =>
          setMessage({ type: 'success', text: 'Password updated successfully.' })
        }
      />
      <MfaSection
        enabled={mfaEnabled}
        onToggle={() => setMfaEnabled((p) => !p)}
      />
      <SessionControl onLogout={() => setModalOpen(true)} />
      <LogoutAllDevicesModal
        isOpen={modalOpen}
        onCancel={() => setModalOpen(false)}
        onConfirm={() => setModalOpen(false)}
      />
      {message && (
        <div className="rounded-md bg-green-50 border border-green-200 p-3 text-green-700">
          {message.text}
        </div>
      )}
    </div>
  );
}
