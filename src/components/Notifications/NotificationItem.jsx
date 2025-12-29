import { ICON_CONFIG, formatTimeAgo } from './notificationUtils';

export default function NotificationItem({
  notification,
  selected,
  onToggle,
  onClick,
}) {
  const { Icon, className } = ICON_CONFIG[notification.type] || ICON_CONFIG.info;
  const isRead = notification.status === 'read';

  return (
    <div
      className={`rounded-xl border bg-white px-4 py-4 hover:bg-slate-50 ${
        notification.isHighlighted && !isRead ? 'border-l-4 border-l-primary' : ''
      }`}
    >
      <div className="flex gap-3">
        <button onClick={onToggle}>
          <span
            className={`inline-flex h-4 w-4 rounded border ${
              selected ? 'bg-primary border-primary' : 'border-slate-300'
            }`}
          />
        </button>

        <div className="flex-1 cursor-pointer" onClick={onClick}>
          <div className="flex gap-3">
            <div className={`h-8 w-8 flex items-center justify-center rounded-full ${className}`}>
              <Icon className="w-4 h-4" />
            </div>

            <div>
              <h3 className="font-semibold text-secondary">{notification.title}</h3>
              <p className="text-sm text-slate-600">{notification.message}</p>
              <span className="text-xs text-slate-400">
                {formatTimeAgo(notification.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
