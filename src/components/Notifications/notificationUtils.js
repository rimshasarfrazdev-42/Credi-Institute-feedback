// notificationUtils.js
import { Clock3, CheckCircle2, CircleAlert } from "lucide-react";

export const ICON_CONFIG = {
  warning: {
    Icon: Clock3,
    className: "text-[#D7AE0B]/50",
  },
  success: {
    Icon: CheckCircle2,
    className: "text-[#22C55E]/50",
  },
  info: {
    Icon: CircleAlert,
    className: "text-[#213BBD]/50 rotate-180 transition-transform",
  },
  error: {
    Icon: CircleAlert,
    className: "text-[#EF4444]/50",
  },
};

export const FILTER_OPTIONS = [
  { label: "All Notifications", value: "all" },
  { label: "Unread Only", value: "unread" },
  { label: "Verified", value: "verified" },
  { label: "Expiring", value: "expiring" },
  { label: "Revoked", value: "revoked" },
];

export function formatTimeAgo(createdAt) {
  if (!createdAt) return "";
  const diff = Math.max((Date.now() - new Date(createdAt)) / 60000, 1);
  if (diff < 60) return `${Math.round(diff)}m ago`;
  if (diff < 1440) return `${Math.round(diff / 60)}h ago`;
  return diff < 2880 ? "Yesterday" : `${Math.round(diff / 1440)} days ago`;
}
