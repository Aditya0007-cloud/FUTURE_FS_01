import { useState } from 'react';
import { motion } from 'framer-motion';
import { sendContactMessage } from '../utils/contact.js';
import { validateContact } from '../utils/validators.js';
import { profile } from '../data/profile.js';

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', botField: '' });
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setFeedback('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateContact(form);
    if (validation) {
      setFeedback(validation);
      return;
    }

    try {
      setStatus('pending');
      const response = await sendContactMessage(form);
      setStatus('success');
      setFeedback(response.message || 'Message sent successfully!');
      setForm({ name: '', email: '', subject: '', message: '', botField: '' });
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'There was an error sending your message.');
    }
  };

  return (
    <section id="contact" className="px-6 pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Contact</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Let's build your next digital experience.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">
            Use the form below to reach out for internship opportunities, collaborations, or product design discussions.
          </p>
        </motion.div>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900"
          >
            <input type="text" name="botField" value={form.botField} onChange={handleChange} className="hidden" autoComplete="off" />
            <div className="grid gap-6">
              <label className="space-y-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                Subject
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                Message
                <textarea
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </label>
              <div className="flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={status === 'pending'}
                >
                  {status === 'pending' ? 'Sending…' : 'Send message'}
                </button>
                <p className="text-sm text-slate-500 dark:text-slate-400">Basic spam prevention included.</p>
              </div>
              {feedback && (
                <p className={`rounded-lg px-4 py-3 text-sm ${status === 'error' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-200' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200'}`}>
                  {feedback}
                </p>
              )}
            </div>
          </form>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Reach out</p>
                <h3 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Get in touch for internship projects.</h3>
              </div>
              <div className="grid gap-4">
                <div className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-950">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Email</p>
                  <p className="mt-2 text-base text-slate-900 dark:text-slate-100">{profile.contact.email}</p>
                </div>
                <div className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-950">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Location</p>
                  <p className="mt-2 text-base text-slate-900 dark:text-slate-100">{profile.contact.location}</p>
                </div>
                <div className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-950">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Response time</p>
                  <p className="mt-2 text-base text-slate-900 dark:text-slate-100">{profile.contact.responseTime}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
