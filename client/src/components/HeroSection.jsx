import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';

function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden px-6 pb-20 pt-16 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-80 bg-hero-gradient opacity-90" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.65 }}
            className="inline-flex rounded-lg bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
          >
            Open to internship opportunities
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.7 }}
            className="mt-4 text-2xl font-medium text-sky-700 dark:text-sky-300"
          >
            {profile.title}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-6 max-w-xl text-lg leading-8 text-slate-700 dark:text-slate-300"
          >
            {profile.intro}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#projects" className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950">
              View Projects
            </a>
            <a
              href={profile.resumeLink}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              download="Aditya_Pareek_Resume.pdf"
            >
              Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500">
              Contact Me
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.75 }}
          className="group relative mx-auto w-full max-w-sm rounded-lg border border-slate-200/80 bg-white/90 p-8 shadow-soft backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/80"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="flex h-36 w-36 items-center justify-center rounded-lg bg-slate-950 text-5xl font-semibold text-white shadow-xl shadow-slate-900/15 dark:bg-white dark:text-slate-950">
              AP
            </div>
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Personal Portfolio</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Creating crisp digital products.</h2>
            </div>
            <div className="grid w-full gap-3 rounded-lg bg-slate-50 p-4 text-left dark:bg-slate-950">
              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Stack</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">React · Tailwind · Node.js</p>
              </div>
              <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Availability</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">Open for internship opportunities</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
