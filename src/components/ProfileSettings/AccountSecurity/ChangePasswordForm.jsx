import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { initialPasswords, validatePasswordForm } from './securityUtils';
export default function ChangePasswordForm({ onSuccess }) {
  const [values, setValues] = useState(initialPasswords);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState({ current: false, new: false, confirm: false });
  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validatePasswordForm(values);
    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setValues(initialPasswords);
    setLoading(false);
    onSuccess();
  };
  const PasswordField = ({ name, label }) => (
    <div className="space-y-1">
      <label className="text-sm font-medium">{label}</label>
      <div className="relative">
        <input
          name={name}
          type={show[name] ? 'text' : 'password'}
          value={values[name]}
          onChange={handleChange}
          className={`w-full rounded-md border px-3 py-2 pr-10 text-sm ${
            errors[name] ? 'border-red-500' : 'border-slate-300'
          }`}
        />
        <button
          type="button"
          onClick={() => setShow({ ...show, [name]: !show[name] })}
          className="absolute right-3 top-2.5 text-slate-500"
        >
          {show[name] ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {errors[name] && <p className="text-sm text-red-600">{errors[name]}</p>}
    </div>
  );
  return (
    <section className="border rounded-lg">
      <div className="flex items-center gap-2 px-5 py-3 border-b">
        <Lock className="w-5 h-5" />
        <h3 className="font-semibold">Change Password</h3>
      </div>
      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        <PasswordField name="currentPassword" label="Current Password" />
        <PasswordField name="newPassword" label="New Password" />
        <PasswordField name="confirmPassword" label="Confirm New Password" />
        <button
          disabled={loading}
          className="px-4 py-2 text-sm text-white rounded-md bg-primary"
        >
          {loading ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </section>
  );
}
