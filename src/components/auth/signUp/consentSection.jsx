export default function ConsentSection({
  consentAccepted,
  onToggleConsent,
  onOpenTerms,
  onOpenPrivacy,
  error,
}) {
  return (
    <div>
      <div className="flex items-start gap-2">
        <input
          id="consentAccepted"
          type="checkbox"
          checked={consentAccepted}
          onChange={onToggleConsent}
          className="mt-[3px] h-3.5 w-3.5 rounded border border-[#b6bfd1]"
        />

        <label
          htmlFor="consentAccepted"
          className="text-xs leading-snug sm:text-sm text-slate-600"
        >
          I agree to the{" "}
          <button
            type="button"
            onClick={onOpenTerms}
            className="underline text-primary"
          >
            Terms &amp; Conditions
          </button>{" "}
          and{" "}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="underline text-primary"
          >
            Privacy Policy
          </button>
          .
        </label>
      </div>

      {error && (
        <p className="mt-2 text-xs text-red-500 sm:text-sm">{error}</p>
      )}
    </div>
  );
}
