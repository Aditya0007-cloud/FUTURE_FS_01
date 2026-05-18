import { useEffect, useState } from 'react';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href="#hero"
      className={`fixed right-6 bottom-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-950 text-white shadow-xl shadow-slate-950/20 transition ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'} hover:bg-slate-800`}
      aria-label="Back to top"
    >
      ↑
    </a>
  );
}

export default BackToTop;
