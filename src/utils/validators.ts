export function isValidEmail(email: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

export function isStrongPassword(password: string) {
  return password.length >= 8 && /\d/.test(password) && /[a-zA-Z]/.test(password);
}
