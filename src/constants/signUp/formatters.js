export function onlyDigits(value = "") {
  return value.replace(/\D/g, "");
}

// EIN: keep 9 digits, format as XX-XXXXXXX
export function formatEIN(value = "") {
  const digits = onlyDigits(value).slice(0, 9);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}-${digits.slice(2)}`;
}

// Phone: allow + at start, remove letters, keep common symbols
export function sanitizePhoneInput(value = "") {
  // remove any letters
  const noLetters = value.replace(/[A-Za-z]/g, "");
  // allow digits, spaces, (), -, ., and leading +
  let cleaned = noLetters.replace(/[^+\d\s().-]/g, "");

  // ensure only one leading +
  const plusCount = (cleaned.match(/\+/g) || []).length;
  if (plusCount > 1) cleaned = cleaned.replace(/\+/g, "");
  if (cleaned.includes("+") && !cleaned.startsWith("+")) {
    cleaned = cleaned.replace(/\+/g, "");
  }
  return cleaned;
}
