function LoadingScreen() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="inline-flex flex-col items-center gap-4 rounded-lg border border-slate-200 bg-white px-10 py-12 shadow-soft dark:border-slate-800 dark:bg-slate-950">
        <div className="h-20 w-20 animate-spin rounded-full border-4 border-slate-300 border-t-sky-600" />
        <div className="text-center">
          <p className="text-lg font-semibold text-slate-950 dark:text-white">Preparing your experience</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Loading portfolio content and animations.</p>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
