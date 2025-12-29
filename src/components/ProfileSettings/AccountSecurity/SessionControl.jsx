export default function SessionControl({ onLogout }) {
  return (
    <section className="border rounded-lg p-5 space-y-3">
      <h3 className="font-semibold">Session Control</h3>
      <p className="text-sm text-tertiary">
        Logout from all devices where you are currently signed in.
      </p>
      <button
        onClick={onLogout}
        className="rounded-md bg-primary px-4 py-2 text-sm text-white"
      >
        Logout from All Devices
      </button>
    </section>
  );
}
