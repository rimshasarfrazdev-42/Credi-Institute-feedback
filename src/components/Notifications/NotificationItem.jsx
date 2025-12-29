import { ICON_CONFIG, formatTimeAgo } from "./notificationUtils";

export default function NotificationItem({ notification, selected, onToggle, onClick }) {
  const { Icon, className } = ICON_CONFIG[notification.type] || ICON_CONFIG.info;
  const isRead = notification.status === "read";
  const isNew = notification.isNew ?? !isRead; // ✅ shows New if unread by default

  const toggleSelection = () => {
    onToggle?.();
  };

  const handleToggleButton = (e) => {
    e.stopPropagation(); // prevent card click from firing too
    toggleSelection();
  };

  const handleCardClick = (e) => {
    // single click anywhere toggles checkbox selection
    toggleSelection();

    // optional: preserve "open" behavior via double click
    if (e.detail === 2) {
      onClick?.();
    }
  };

  const handleKeyDown = (e) => {
    // Space / Enter toggles selection
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggleSelection();
    }

    // Optional: Ctrl/Cmd + Enter opens
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      onClick?.();
    }
  };

  return (
    <div className="flex items-start gap-3">
      {/* Checkbox */}
      <button
        type="button"
        onClick={handleToggleButton}
        className="mt-2"
        aria-label={selected ? "Unselect notification" : "Select notification"}
        aria-pressed={selected}
      >
        <span
          className={`inline-flex h-4 w-4 items-center justify-center rounded border transition-colors ${
            selected ? "bg-primary border-primary" : "border-slate-300 bg-white"
          }`}
        >
          {selected ? <span className="block w-2 h-2 bg-white rounded-sm" /> : null}
        </span>
      </button>

      {/* Whole card clickable = toggles selection */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleCardClick}
        onKeyDown={handleKeyDown}
        className={`w-full cursor-pointer rounded-xl border bg-white px-4 py-4 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
          notification.isHighlighted && !isRead ? "border-l-4 border-l-primary" : ""
        }`}
      >
        <div className="flex gap-3">
          <div className={`h-8 w-8 flex items-center justify-center rounded-full ${className}`}>
            <Icon className="w-4 h-4" />
          </div>

          <div className="flex-1">
            {/* Title row */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-secondary">{notification.title}</h3>

                {/* NEW TAG (per figma) */}
                {isNew ? (
                  <span className="px-4 py-0.5 text-[12px] font-semibold text-white bg-primary rounded-md">
                    New
                  </span>
                ) : null}
              </div>

              {/* Optional unread dot (keep or remove; Figma often uses only New tag) */}
              {/* {!isRead ? <span className="w-2 h-2 mt-1 rounded-full bg-primary" /> : null} */}
            </div>

            <p className="mt-1 text-sm text-slate-600">{notification.message}</p>

            <span className="block mt-2 text-xs text-slate-400">
              {formatTimeAgo(notification.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
