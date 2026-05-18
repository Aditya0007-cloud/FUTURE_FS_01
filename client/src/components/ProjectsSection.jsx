import { motion } from 'framer-motion';
import { projects } from '../data/projects.js';

function ProjectsSection() {
  return (
    <section id="projects" className="px-6 pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Projects</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Featured work with modern polish.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">Projects that demonstrate product thinking, responsive layouts, and API-driven interactions.</p>
        </motion.div>
        <div className="grid gap-6 xl:grid-cols-2">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft transition dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="overflow-hidden">
                <img src={project.image} alt={`${project.title} preview`} className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="space-y-5 p-7">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">{project.category}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">{project.title}</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-300">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    target={project.demo.startsWith('http') ? '_blank' : undefined}
                    rel={project.demo.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
                  >
                    Live demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
