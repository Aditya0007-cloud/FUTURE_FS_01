import { profile } from '../data/profile.js';

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-slate-500 dark:text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 {profile.name}. Built with React, Tailwind CSS, and Node.js.</p>
        <p>Designed for internship submissions and real-world product presentation.</p>
      </div>
    </footer>
  );
}

export default Footer;
