import { onlyDigits } from "./formatters";

export function validateEmail(email = "") {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) return "Email is required";
  if (!emailRegex.test(email.trim())) return "Enter a valid email";
  return "";
}

export function validateEIN(ein = "") {
  const digits = onlyDigits(ein);
  if (!digits) return "EIN or Registration Number is required";
  if (digits.length !== 9) return "EIN must be exactly 9 digits (e.g., 12-3456789)";
  return "";
}

export function validateZip(zip = "") {
  const v = zip.trim();
  if (!v) return "Zip is required";
  // US ZIP: 12345 or 12345-6789
  if (!/^\d{5}(-\d{4})?$/.test(v)) return "Enter a valid ZIP (e.g., 12345 or 12345-6789)";
  return "";
}

export function validateState(state = "") {
  const v = state.trim();
  if (!v) return "State is required";
  // US state code (2 letters)
  if (!/^[A-Za-z]{2}$/.test(v)) return "Use 2-letter state code (e.g., CA)";
  return "";
}

export function validatePhone(phone = "") {
  const trimmed = phone.trim();
  if (!trimmed) return "Phone number is required";

  // hard block alphabets
  if (/[A-Za-z]/.test(trimmed)) return "Phone number must not contain letters";

  // must be composed of allowed chars
  if (!/^[+]?[\d\s().-]+$/.test(trimmed)) return "Enter a valid phone number";

  // digit count check (E.164 typical: 7–15 digits)
  const digits = onlyDigits(trimmed);
  if (digits.length < 7 || digits.length > 15) return "Phone must contain 7 to 15 digits";
  return "";
}

export function validatePassword(pw = "") {
  if (!pw) return "Password is required";
  if (pw.length < 8) return "Password must be at least 8 characters";
  if (/\s/.test(pw)) return "Password must not contain spaces";
  if (!/[a-z]/.test(pw)) return "Password must include at least one lowercase letter";
  if (!/[A-Z]/.test(pw)) return "Password must include at least one uppercase letter";
  if (!/\d/.test(pw)) return "Password must include at least one number";
  if (!/[^\w\s]/.test(pw)) return "Password must include at least one special character";
  return "";
}
