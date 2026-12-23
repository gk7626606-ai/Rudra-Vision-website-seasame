import { company } from '@/data/company';

const ENQUIRY_ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT;
const NEWSLETTER_ENDPOINT = import.meta.env.VITE_NEWSLETTER_ENDPOINT;

async function postJson(url, body) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
}

/**
 * Sends an enquiry. With no endpoint configured it opens an email draft instead.
 * Resolves to 'sent' or 'draft', so the UI never claims a message was sent when it wasn't.
 */
export async function submitEnquiry(fields) {
  if (ENQUIRY_ENDPOINT) {
    await postJson(ENQUIRY_ENDPOINT, Object.fromEntries(fields.map((f) => [f.name, f.value])));
    return 'sent';
  }
  const body = fields
    .filter((field) => field.value)
    .map((field) => `${field.label}: ${field.value}`)
    .join('\n');
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
    'Export quote request',
  )}&body=${encodeURIComponent(body)}`;
  return 'draft';
}

/** Resolves to true when stored, false when no newsletter service is configured. */
export async function subscribeToNewsletter(email) {
  if (!NEWSLETTER_ENDPOINT) return false;
  await postJson(NEWSLETTER_ENDPOINT, { email });
  return true;
}
