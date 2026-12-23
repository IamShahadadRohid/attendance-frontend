interface LoadingScreenProps {
  message?: string;
  fullScreen?: boolean;
}

export function LoadingScreen({
  message = "Preparing your workspace...",
  fullScreen = true,
}: LoadingScreenProps) {
  return (
    <div
      className={[
        "relative flex items-center justify-center overflow-hidden",
        "bg-gradient-to-br from-slate-50 via-white to-blue-50/70",
        fullScreen ? "min-h-screen w-full" : "min-h-[240px] w-full rounded-2xl",
      ].join(" ")}
      role="status"
      aria-live="polite"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-indigo-200/20 blur-3xl" />

      <div className="relative flex flex-col items-center px-6 py-12">
        {/* Animated brand mark */}
        <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-[28px] bg-blue-400/10" />

          <div className="absolute inset-1 rounded-[25px] border border-blue-200/70" />

          <div className="relative flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-blue-600 to-indigo-600 shadow-xl shadow-blue-600/20">
            <div className="flex items-end gap-1">
              <span className="h-5 w-2 rounded-full bg-white/70" />
              <span className="h-8 w-2 rounded-full bg-white" />
              <span className="h-6 w-2 rounded-full bg-white/80" />
            </div>
          </div>
        </div>

        <p className="text-sm font-semibold tracking-[0.18em] text-slate-400 uppercase">
          HR Management
        </p>

        <p className="mt-2 text-lg font-semibold tracking-tight text-slate-800">
          {message}
        </p>

        <p className="mt-2 text-sm text-slate-400">
          Just a moment. Everything is getting ready.
        </p>

        {/* Loading progress indicator */}
        <div className="mt-8 flex items-center gap-1.5">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className="h-1.5 w-8 animate-pulse rounded-full bg-blue-500"
              style={{ animationDelay: `${item * 180}ms` }}
            />
          ))}
        </div>
      </div>

      <span className="sr-only">Loading, please wait</span>
    </div>
  );
}
