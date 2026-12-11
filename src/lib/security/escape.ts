/** Escape text before it is placed inside an HTML email template. */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escape and keep line breaks. */
export function escapeMultiline(value: string) {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}
