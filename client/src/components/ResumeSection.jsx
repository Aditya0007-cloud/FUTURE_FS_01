import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';
import { timelineItems } from '../data/timeline.js';

function ResumeSection() {
  const resumeLink = profile.resumeLink || '/resume.pdf';
  const resumeFileName = 'Aditya_Pareek_Resume.pdf';

  return (
    <section id="resume" className="px-6 pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Resume</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Timeline of experience and credentials.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">A sleek timeline layout that highlights education, internships, certifications, and achievements.</p>
        </motion.div>
        <div className="space-y-8">
          {timelineItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="rounded-lg border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{item.subtitle}</p>
                </div>
                <div className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">Verified</div>
              </div>
              <p className="mt-6 text-slate-600 dark:text-slate-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">Resume PDF</p>
            <h3 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Aditya Pareek Resume</h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Download the latest resume or open it in a new tab for a quick review.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={resumeLink}
                className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
                download={resumeFileName}
              >
                Download Resume
              </a>
              <a
                href={resumeLink}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                target="_blank"
                rel="noreferrer"
              >
                View Online
              </a>
            </div>
          </div>
          <a
            href={resumeLink}
            target="_blank"
            rel="noreferrer"
            className="group block overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-soft transition hover:-translate-y-1 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900"
            aria-label="Open resume PDF"
          >
            <div className="flex min-h-72 flex-col justify-between bg-white p-8 dark:bg-slate-950">
              <div>
                <div className="mb-8 h-3 w-28 rounded-lg bg-sky-500" />
                <div className="space-y-3">
                  <div className="h-4 w-3/4 rounded-lg bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-2/3 rounded-lg bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-5/6 rounded-lg bg-slate-200 dark:bg-slate-800" />
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="h-16 rounded-lg bg-slate-100 dark:bg-slate-900" />
                  <div className="h-16 rounded-lg bg-slate-100 dark:bg-slate-900" />
                </div>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200">
                <span>{resumeFileName}</span>
                <span className="text-sky-600 transition group-hover:translate-x-1">Open</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

export default ResumeSection;
