import NotificationItem from './NotificationItem';

export default function NotificationList({
  notifications,
  selectedIds,
  onToggle,
  onClick,
}) {
  if (!notifications.length) {
    return <p className="py-6 text-center text-sm text-slate-500">No notifications found.</p>;
  }

  return notifications.map((n) => (
    <NotificationItem
      key={n.id}
      notification={n}
      selected={selectedIds.includes(n.id)}
      onToggle={() => onToggle(n.id)}
      onClick={() => onClick(n.id)}
    />
  ));
}
