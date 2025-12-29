import { Clock3, CheckCircle2, UserPlus2, XCircle } from 'lucide-react';

export const ICON_CONFIG = {
  warning: { Icon: Clock3, className: 'text-amber-500' },
  success: { Icon: CheckCircle2, className: 'text-emerald-500' },
  info: { Icon: UserPlus2, className: 'text-indigo-500' },
  error: { Icon: XCircle, className: 'text-rose-500' },
};

export const FILTER_OPTIONS = [
  { label: 'All Notifications', value: 'all' },
  { label: 'Unread Only', value: 'unread' },
  { label: 'Verified', value: 'verified' },
  { label: 'Expiring', value: 'expiring' },
  { label: 'Revoked', value: 'revoked' },
];

export function formatTimeAgo(createdAt) {
  if (!createdAt) return '';
  const diff = Math.max((Date.now() - new Date(createdAt)) / 60000, 1);
  if (diff < 60) return `${Math.round(diff)}m ago`;
  if (diff < 1440) return `${Math.round(diff / 60)}h ago`;
  return diff < 2880 ? 'Yesterday' : `${Math.round(diff / 1440)} days ago`;
}
