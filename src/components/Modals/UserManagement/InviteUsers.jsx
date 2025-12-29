import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useClickOutside from "../../../hooks/useClickOutside";

export function InviteUserModal({ onClose, onInvite }) {
  const roles = ["Admin", "Credentialing Officer", "Recruiter", "Viewer"];

  const modalRef = useRef(null);
  useClickOutside(modalRef, onClose);

  // form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  // dropdown
  const [open, setOpen] = useState(false);
  const roleWrapRef = useRef(null);

  // validation
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
  });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateAll = (values) => {
    const next = { firstName: "", lastName: "", email: "", role: "" };

    const fn = String(values.firstName || "").trim();
    const ln = String(values.lastName || "").trim();
    const em = String(values.email || "").trim();
    const rl = String(values.role || "").trim();

    if (!fn) next.firstName = "First name is required";
    else if (fn.length < 2) next.firstName = "First name must be at least 2 characters";

    if (!ln) next.lastName = "Last name is required";
    else if (ln.length < 2) next.lastName = "Last name must be at least 2 characters";

    if (!em) next.email = "Email is required";
    else if (!emailRegex.test(em)) next.email = "Enter a valid email address";

    if (!rl) next.role = "Role is required";

    return next;
  };

  const hasErrors = (errs) => Object.values(errs).some(Boolean);

  const handleInvite = () => {
    const values = { firstName, lastName, email, role };
    const v = validateAll(values);
    setErrors(v);
    if (hasErrors(v)) return;

    const payload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      role: role.trim(),
    };

    // call parent handler if provided
    onInvite?.(payload);

    // close modal
    onClose?.();
  };

  // close dropdown if user clicks outside role area (but still inside modal)
  useEffect(() => {
    const handler = (e) => {
      if (!open) return;
      if (roleWrapRef.current && !roleWrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // esc closes dropdown, and optionally modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (open) setOpen(false);
        else onClose?.();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
      <div className="absolute inset-0 bg-secondary/80" />

      <div
        ref={modalRef}
        className="relative w-full max-w-md rounded-xl bg-white p-4 max-h-[85vh] overflow-y-auto"
      >
        <h3 className="mb-2 text-lg font-semibold">Invite New User</h3>

        {/* First Name */}
        <label className="text-sm font-medium text-subtext">First Name</label>
        <input
          value={firstName}
          onChange={(e) => {
            const v = e.target.value;
            setFirstName(v);
            if (errors.firstName) {
              setErrors((p) => ({ ...p, firstName: v.trim() ? "" : "First name is required" }));
            }
          }}
          onBlur={() => setErrors((p) => ({ ...p, ...validateAll({ firstName, lastName, email, role }) }))}
          className={`w-full rounded-lg border px-3 py-2 text-sm mb-1 mt-1.5 outline-none focus:ring-2 focus:ring-primary ${
            errors.firstName ? "border-red-500 focus:ring-red-100" : ""
          }`}
          placeholder="Enter first name"
        />
        {errors.firstName ? <p className="mb-2 text-sm text-red-500">{errors.firstName}</p> : <div className="mb-2" />}

        {/* Last Name */}
        <label className="text-sm font-medium text-subtext">Last Name</label>
        <input
          value={lastName}
          onChange={(e) => {
            const v = e.target.value;
            setLastName(v);
            if (errors.lastName) {
              setErrors((p) => ({ ...p, lastName: v.trim() ? "" : "Last name is required" }));
            }
          }}
          onBlur={() => setErrors((p) => ({ ...p, ...validateAll({ firstName, lastName, email, role }) }))}
          className={`w-full rounded-lg border px-3 py-2 text-sm mb-1 mt-1.5 outline-none focus:ring-2 focus:ring-primary ${
            errors.lastName ? "border-red-500 focus:ring-red-100" : ""
          }`}
          placeholder="Enter last name"
        />
        {errors.lastName ? <p className="mb-2 text-sm text-red-500">{errors.lastName}</p> : <div className="mb-2" />}

        {/* Email */}
        <label className="text-sm font-medium text-subtext">Email</label>
        <input
          value={email}
          onChange={(e) => {
            const v = e.target.value;
            setEmail(v);
            if (errors.email) {
              const t = v.trim();
              setErrors((p) => ({
                ...p,
                email: !t ? "Email is required" : emailRegex.test(t) ? "" : "Enter a valid email address",
              }));
            }
          }}
          onBlur={() => setErrors((p) => ({ ...p, ...validateAll({ firstName, lastName, email, role }) }))}
          className={`w-full rounded-lg border px-3 py-2 text-sm mb-1 mt-1.5 outline-none focus:ring-2 focus:ring-primary ${
            errors.email ? "border-red-500 focus:ring-red-100" : ""
          }`}
          placeholder="you@hospital.org"
        />
        {errors.email ? <p className="mb-2 text-sm text-red-500">{errors.email}</p> : <div className="mb-2" />}

        {/* Role */}
      <label className="text-sm font-medium text-subtext">Role</label>

<div className="relative mb-3 mt-1.5">
  <button
    type="button"
    className={`w-full rounded-lg border px-3 py-2 flex justify-between items-center text-sm bg-white ${
      errors.role ? "border-red-500" : ""
    }`}
    onClick={() => setOpen((o) => !o)}
  >
    <span className={role ? "text-secondary" : "text-slate-400"}>
      {role || "Select role"}
    </span>
    <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
  </button>

  {open && (
    <div
      className="absolute left-0 right-0 z-50 mt-1 bg-white border rounded-lg shadow-lg"
      style={{ maxHeight: "200px", overflowY: "auto" }}
    >
      {roles.map((r) => (
        <button
          key={r}
          type="button"
          className="w-full px-3 py-2 text-sm text-left hover:bg-gray-100"
          onClick={() => {
            setRole(r);
            setOpen(false);
            if (errors.role) setErrors((p) => ({ ...p, role: "" }));
          }}
        >
          {r}
        </button>
      ))}
    </div>
  )}
</div>

{errors.role && <p className="text-sm text-red-500">{errors.role}</p>}

        {errors.role ? <p className="mb-2 text-sm text-red-500">{errors.role}</p> : <div className="mb-2" />}

        <div className="flex items-start gap-2 p-3 mb-3 text-xs rounded-lg bg-primary/10 text-primary">
          <img src="/UserManagement/mail.svg" alt="mail" />
          <div>
            An invitation email will be sent to the user with instructions to set up their
            account.
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 text-sm border rounded-lg text-tertiary"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleInvite}
            className="flex-1 py-2 text-sm text-white rounded-lg bg-primary"
          >
            Invite User
          </button>
        </div>
      </div>
    </div>
  );
}
