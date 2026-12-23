import { useRegisterSW } from "virtual:pwa-register/react";
import { FiRefreshCw, FiX, FiCheck } from "react-icons/fi";

import AppRoutes from "./app/routes/AppRoutes";

function App() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    immediate: true,

    onRegisterError(error) {
      console.error("Service worker registration failed:", error);
    },
  });

  function dismissNotification() {
    setOfflineReady(false);
    setNeedRefresh(false);
  }

  return (
    <>
      <AppRoutes />

      {(needRefresh || offlineReady) && (
        <div
          className="fixed inset-x-4 bottom-24 z-[100] sm:bottom-6 sm:left-auto sm:right-6 sm:w-[380px]"
          role="status"
          aria-live="polite"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
            {needRefresh ? (
              <>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#F40026]">
                    <FiRefreshCw className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      Update available
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      A new version of the attendance app is ready. Update to
                      get the latest improvements.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={dismissNotification}
                    aria-label="Dismiss update notification"
                    className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    <FiX className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={dismissNotification}
                    className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                  >
                    Later
                  </button>

                  <button
                    type="button"
                    onClick={() => void updateServiceWorker(true)}
                    className="rounded-lg bg-[#F40026] px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                  >
                    Update now
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <FiCheck className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      App ready
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      App files are cached for offline loading. Attendance
                      actions still require an internet connection.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={dismissNotification}
                    aria-label="Dismiss notification"
                    className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    <FiX className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={dismissNotification}
                    className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                  >
                    Got it
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
