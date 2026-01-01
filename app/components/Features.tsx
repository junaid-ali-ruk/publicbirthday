export function Features() {
  return (
    <div className="w-full px-4 py-12 md:px-10 md:py-20 flex justify-center bg-white dark:bg-slate-900/50">
      <div className="max-w-[960px] w-full flex flex-col gap-12">
        <div className="flex flex-col items-center text-center gap-4">
          <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold tracking-tight">
            Why use Birthday Finder?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl">
            See the exact moment they entered the world and how much time has passed since.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="flex flex-col gap-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-background-light dark:bg-slate-800 p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">schedule</span>
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-2">Precise Age</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Track age down to the exact second. Watch the counter tick in real-time.
              </p>
            </div>
          </div>
          {/* Card 2 */}
          <div className="flex flex-col gap-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-background-light dark:bg-slate-800 p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">public</span>
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-2">Global Database</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Find friends from all over the world with our extensive public registry.
              </p>
            </div>
          </div>
          {/* Card 3 */}
          <div className="flex flex-col gap-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-background-light dark:bg-slate-800 p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">bolt</span>
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-2">Instant Search</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Get results in milliseconds. Our optimized search engine is blazing fast.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
