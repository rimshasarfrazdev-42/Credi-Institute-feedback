import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import useClickOutside from "../../../hooks/useClickOutside";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export default function SendInvitationModal({ isOpen, onClose, onSubmit }) {
  const [accessTypeOpen, setAccessTypeOpen] = useState(false);
  const [expiryOpen, setExpiryOpen] = useState(false);

  const [email, setEmail] = useState("");
  const [accessType, setAccessType] = useState("");
  const [purpose, setPurpose] = useState("");
  const [expiry, setExpiry] = useState("Custom");
  const [confirmed, setConfirmed] = useState(false);

  const [touched, setTouched] = useState({
    email: false,
    accessType: false,
    purpose: false,
    confirmed: false,
  });

  const accessOptions = ["View Only", "View + Download"];
  const expiryOptions = ["7 Days", "30 Days", "60 Days", "Custom"];

  const modalRef = useRef(null);
  const accessRef = useRef(null);
  const expiryRef = useRef(null);

  // ✅ Call hooks unconditionally; only act when open
  useClickOutside(modalRef, () => {
    if (isOpen) onClose?.();
  });

  useClickOutside(accessRef, () => {
    if (isOpen) setAccessTypeOpen(false);
  });

  useClickOutside(expiryRef, () => {
    if (isOpen) setExpiryOpen(false);
  });

  // ✅ Compute errors ALWAYS (hook order stable)
  const errors = useMemo(() => {
    const next = { email: "", accessType: "", purpose: "", confirmed: "" };

    const e = email.trim();
    if (!e) next.email = "Provider email is required.";
    else if (!EMAIL_RE.test(e))
      next.email = "Enter a valid email (e.g., you@hospital.org).";

    if (!accessType) next.accessType = "Access type is required.";

    const p = purpose.trim();
    if (!p) next.purpose = "Purpose of access is required.";
    else if (p.length < 5) next.purpose = "Purpose should be at least 5 characters.";

    if (!confirmed) next.confirmed = "You must confirm compliance to proceed.";

    return next;
  }, [email, accessType, purpose, confirmed]);

  const canSubmit =
    !errors.email && !errors.accessType && !errors.purpose && !errors.confirmed;

  // ✅ Reset when modal opens
  useEffect(() => {
    if (!isOpen) return;

    setAccessTypeOpen(false);
    setExpiryOpen(false);
    setEmail("");
    setAccessType("");
    setPurpose("");
    setExpiry("Custom");
    setConfirmed(false);
    setTouched({
      email: false,
      accessType: false,
      purpose: false,
      confirmed: false,
    });
  }, [isOpen]);

  const submitHandler = () => {
    setTouched({
      email: true,
      accessType: true,
      purpose: true,
      confirmed: true,
    });

    if (!canSubmit) return;

    const payload = {
      email: email.trim(),
      accessType,
      purpose: purpose.trim(),
      expiry,
      confirmed,
    };

    if (typeof onSubmit === "function") onSubmit(payload);
    else onClose?.();
  };

  const inputBase =
    "w-full px-3 py-2 mt-1 text-sm border rounded-lg outline-none border-tertiary/30 focus:ring-1 focus:ring-primary";
  const errorInput = "border-red-400 focus:ring-red-500 focus:border-red-500";

  const showEmailError = touched.email && errors.email;
  const showAccessError = touched.accessType && errors.accessType;
  const showPurposeError = touched.purpose && errors.purpose;
  const showConfirmedError = touched.confirmed && errors.confirmed;

  // ✅ Render condition AFTER hooks
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-secondary/80" />

      <div
        ref={modalRef}
        className="relative w-full max-w-lg px-4 py-4 overflow-y-auto bg-white shadow-xl rounded-xl"
      >
        <h2 className="text-xl font-semibold text-secondary">Invite Provider</h2>

        {/* Provider Email */}
        <div className="mt-3">
          <label className="text-sm font-medium text-secondary">
            Provider Email 
          </label>

          <input
            type="email"
            placeholder="you@hospital.org"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((p) => ({ ...p, email: true }))}
            className={`${inputBase} ${showEmailError ? errorInput : ""}`}
          />

          {showEmailError && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Access Type */}
        <div className="relative mt-3" ref={accessRef}>
          <label className="text-sm font-medium text-secondary">
            Access Type 
          </label>

          <button
            type="button"
            className={`mt-1 flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm ${
              showAccessError ? "border-red-400" : "border-tertiary/30"
            }`}
            onClick={() => {
              setAccessTypeOpen((v) => !v);
              setExpiryOpen(false);
            }}
            onBlur={() => setTouched((p) => ({ ...p, accessType: true }))}
            aria-haspopup="listbox"
            aria-expanded={accessTypeOpen}
          >
            <span className={accessType ? "text-secondary" : "text-tertiary"}>
              {accessType || "Select access type"}
            </span>
            <ChevronDown className="w-4 h-4 text-tertiary" />
          </button>

          {accessTypeOpen && (
            <div className="absolute left-0 z-50 w-full mt-1 overflow-hidden bg-white border rounded-lg shadow-md top-full border-tertiary/30">
              {accessOptions.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  className="block w-full px-3 py-2 text-sm text-left hover:bg-gray-100"
                  onClick={() => {
                    setAccessType(opt);
                    setAccessTypeOpen(false);
                    setTouched((p) => ({ ...p, accessType: true }));
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {showAccessError && (
            <p className="mt-1 text-xs text-red-600">{errors.accessType}</p>
          )}
        </div>

        {/* Purpose */}
        <div className="mt-3">
          <label className="text-sm font-medium text-secondary">
            Purpose of Access 
          </label>

          <input
            type="text"
            placeholder="Credentialing for..."
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            onBlur={() => setTouched((p) => ({ ...p, purpose: true }))}
            className={`${inputBase} ${showPurposeError ? errorInput : ""}`}
          />

          {showPurposeError && (
            <p className="mt-1 text-xs text-red-600">{errors.purpose}</p>
          )}
        </div>

        {/* Access Expiry */}
        <div className="relative mt-3" ref={expiryRef}>
          <label className="text-sm font-medium text-secondary">Access Expiry</label>

          <button
            type="button"
            className="flex items-center justify-between w-full px-3 py-2 mt-1 text-sm border rounded-lg border-tertiary/30"
            onClick={() => {
              setExpiryOpen((v) => !v);
              setAccessTypeOpen(false);
            }}
            aria-haspopup="listbox"
            aria-expanded={expiryOpen}
          >
            <span className="text-secondary">{expiry}</span>
            <ChevronDown className="w-4 h-4 text-tertiary" />
          </button>

          {expiryOpen && (
            <div className="absolute left-0 z-50 w-full mt-1 overflow-hidden bg-white border rounded-lg shadow-md top-full border-tertiary/30">
              {expiryOptions.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  className="block w-full px-3 py-2 text-sm text-left hover:bg-gray-100"
                  onClick={() => {
                    setExpiry(opt);
                    setExpiryOpen(false);
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Confirmation */}
        <div className="mt-4">
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-1"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              onBlur={() => setTouched((p) => ({ ...p, confirmed: true }))}
            />
            <p className="text-xs leading-4 text-secondary">
              I confirm that this access request is for legitimate credentialing
              purposes in compliance with CrediSync Terms & Privacy Policy.
            </p>
          </div>

          {showConfirmedError && (
            <p className="mt-1 text-xs text-red-600">{errors.confirmed}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 bg-white border rounded-md border-tertiary/40 text-tertiary hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={submitHandler}
            disabled={!canSubmit}
            className="flex-1 py-2 text-white rounded-md bg-primary hover:bg-primary/95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send Invitation
          </button>
        </div>
      </div>
    </div>
  );
}
