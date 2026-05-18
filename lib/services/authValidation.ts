const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const egyptPhonePattern = /^(?:\+?20|0)?1[0125][0-9]{8}$/;

export function normalizeEgyptPhone(phone: string) {
  return phone.replace(/[\s()-]/g, "");
}

export function validateEmail(email: string) {
  if (!email.trim()) return "Email is required.";
  if (!emailPattern.test(email.trim())) return "Enter a valid email address.";
  return "";
}

export function validateEgyptPhone(phone: string) {
  const normalized = normalizeEgyptPhone(phone);
  if (!normalized) return "Phone number is required.";
  if (!egyptPhonePattern.test(normalized)) return "Enter a valid Egyptian mobile number, like 01012345678 or +201012345678.";
  return "";
}

export function validatePassword(password: string) {
  if (!password) return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  return "";
}
