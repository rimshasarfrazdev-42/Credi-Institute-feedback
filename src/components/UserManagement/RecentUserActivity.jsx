import { recentActivity } from "../../constants/userManagementData/recentActivityData";

export function RecentUserActivity() {
  return (
    <div className="px-4 py-4 mt-4 bg-white border shadow-sm rounded-xl sm:px-6">
      <h3 className="text-base font-semibold sm:text-lg">Recent User Activity</h3>
      <p className="mb-4 text-xs text-tertiary sm:text-sm">
        Latest user actions for audit compliance
      </p>

      <div className="space-y-3 sm:space-y-4">
        {recentActivity.map((item, i) => (
          <div
            key={i}
            className="flex flex-col gap-1 pb-3 border-b last:border-b-0 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="min-w-0">
              {/* user */}
              <p className="text-sm font-medium text-secondary sm:font-normal">
                {item.user}
              </p>

              {/* action: wrap nicely on mobile */}
              <p className="mt-0.5 text-xs text-secondary break-words sm:text-xs">
                {item.action}
              </p>
            </div>

            {/* time: stays right on desktop, becomes second line on mobile */}
            <span className="text-xs text-tertiary sm:whitespace-nowrap">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
