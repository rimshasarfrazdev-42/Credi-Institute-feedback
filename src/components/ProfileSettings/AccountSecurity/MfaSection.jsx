export default function MfaSection({ enabled, onToggle }) {
  return (
    <section className="border rounded-lg p-5 flex justify-between items-start">
      <div>
        <h3 className="font-semibold">Multi-Factor Authentication (MFA)</h3>
        <p className="text-sm text-tertiary mt-1">
          Protect your account with an additional verification step.
        </p>
      </div>
      <button
        role="switch"
        aria-checked={enabled}
        onClick={onToggle}
        className={`h-6 w-11 rounded-full ${
          enabled ? 'bg-primary' : 'bg-slate-200'
        }`}
      >
        <span
          className={`block h-4 w-4 bg-white rounded-full transition ${
            enabled ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </section>
  );
}
