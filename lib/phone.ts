/**
 * Formats an Indian mobile number with a fixed `+91 ` prefix
 * and `XXXXX XXXXX` (5 + 5 digit) grouping.
 * Handles browser autofill values such as `+919876543210`,
 * `919876543210`, `09876543210`, or `9876543210`.
 */
export function formatFixedIndianPhone(raw: string): string {
  const trimmed = raw.trim();
  const digitsOnly = raw.replace(/\D/g, '');
  let subscriber = digitsOnly;

  if (trimmed.startsWith('+91')) {
    subscriber = digitsOnly.slice(2);
  } else if (trimmed.startsWith('+9') && digitsOnly.length <= 2) {
    // Prevent deleting the fixed `+91 ` prefix via Backspace
    subscriber = '';
  } else if (digitsOnly.length > 10 && digitsOnly.startsWith('91')) {
    subscriber = digitsOnly.slice(2);
  } else if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    subscriber = digitsOnly.slice(1);
  }

  subscriber = subscriber.slice(0, 10);

  if (subscriber.length === 0) return '+91 ';
  if (subscriber.length <= 5) return `+91 ${subscriber}`;
  return `+91 ${subscriber.slice(0, 5)} ${subscriber.slice(5)}`;
}
