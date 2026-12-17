/* Shared component namespace and DOM query helpers. */

window.LiDynasty = window.LiDynasty || {};
window.LiDynasty.modules = window.LiDynasty.modules || {};
window.LiDynasty.$ = (selector) => document.querySelector(selector);
window.LiDynasty.$$ = (selector) => [...document.querySelectorAll(selector)];

/*
 * Send a form to the configured endpoint (Formspree-compatible JSON POST).
 * With no endpoint configured, open the visitor's email app with the details filled in.
 * Resolves to 'sent' or 'mailto'; rejects if the endpoint returns an error.
 */
window.LiDynasty.sendForm = async function (subject, fields) {
  const settings = window.siteSettings || {};
  if (settings.formEndpoint) {
    const response = await fetch(settings.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, ...fields })
    });
    if (!response.ok) throw new Error('Form endpoint returned ' + response.status);
    return 'sent';
  }
  const body = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`)
    .join('\n');
  window.location.href = `mailto:${settings.email || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return 'mailto';
};

window.LiDynasty.escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
));
