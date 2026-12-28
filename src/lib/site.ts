export const SUPPORT_EMAIL = "cs@bioverbiometrics.com"

export function mailto(subject: string, body = "") {
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
