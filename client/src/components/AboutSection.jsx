import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';

function AboutSection() {
  return (
    <section id="about" className="px-6 pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">About Me</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Designed for growth, built for impact.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">
            {profile.description}
          </p>
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Education</h3>
            <p className="mt-4 text-slate-600 dark:text-slate-300">{profile.education}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Career Goals</h3>
            <p className="mt-4 text-slate-600 dark:text-slate-300">{profile.goals}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Strengths</h3>
            <ul className="mt-4 space-y-3 text-slate-600 dark:text-slate-300">
              {profile.strengths.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-sky-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Achievements</h3>
            <ul className="mt-4 space-y-4 text-slate-600 dark:text-slate-300">
              {profile.achievements.map((item) => (
                <li key={item} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Core Focus</h3>
            <p className="mt-4 text-slate-600 dark:text-slate-300">I combine strategy, design, and frontend execution to build products that are scalable and visually compelling.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
