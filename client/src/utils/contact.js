const API_URL = import.meta.env.VITE_API_URL ?? '';

export async function sendContactMessage(form) {
  const response = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Unable to send message');
  }

  return response.json();
}
