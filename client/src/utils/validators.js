export function validateContact(payload) {
  if (!payload.name.trim()) return 'Please enter your name.';
  if (!payload.email.trim()) return 'Please enter your email address.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email)) return 'Please enter a valid email address.';
  if (!payload.subject.trim()) return 'Please include a subject.';
  if (!payload.message.trim()) return 'Please write a message.';
  if (payload.message.length < 15) return 'Message should be at least 15 characters long.';
  return '';
}
