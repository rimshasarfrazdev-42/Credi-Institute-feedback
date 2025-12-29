export default function NotificationHeader({ onMarkAll, onClearAll }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-base font-semibold sm:text-xl text-secondary">
          Notifications
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Stay updated on provider credentials and access requests
        </p>
      </div>

      <div className="flex gap-4 text-xs sm:text-sm">
        <button
          onClick={onMarkAll}
          className="font-semibold underline text-[16px] text-primary"
        >
          Mark All as Read
        </button>
        <button
          onClick={onClearAll}
          className="rounded-lg bg-primary px-3.5 py-2 text-[16px] font-semibold text-white"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
