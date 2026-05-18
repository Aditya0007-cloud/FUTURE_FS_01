import { motion } from 'framer-motion';
import { skills } from '../data/skills.js';

function SkillsSection() {
  return (
    <section id="skills" className="px-6 pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Skills</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Technical strengths organized for impact.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">A polished skillset tailored to modern startup and product teams.</p>
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-4">
          {skills.map((section) => (
            <motion.div
              key={section.category}
              whileHover={{ y: -6 }}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft transition dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{section.category}</h3>
              <div className="mt-5 space-y-3">
                {section.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
