export default function RegistrationSubmittedModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center !mt-0">
      <div className="absolute inset-0 bg-secondary/80 " onClick={onClose}></div>
      <div className="relative bg-white rounded-xl shadow-x w-full max-w-[530px] shadow-lg p-4 animate-fadeIn m-4">
        <div className="flex items-center gap-2 mb-2">
          <img src="/checkCircle.svg" alt="Checked Circle" />
          <h2 className="text-lg font-semibold text-gray-900">
            Your registration request has been submitted for review.
          </h2>
        </div>
        <p className="text-tertiary text-sm mt-2">
          Your registration request has been submitted for review by the CrediSync admin team.
        </p>
        <p className="text-tertiary text-sm mt-2">
          Upon approval, you will receive an email with instructions to activate your account.
        </p>
        <button
          onClick={onClose}
          className="mt-6 w-full py-2.5 bg-primary text-white rounded-md font-medium text-sm hover:bg-[#093557]"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
