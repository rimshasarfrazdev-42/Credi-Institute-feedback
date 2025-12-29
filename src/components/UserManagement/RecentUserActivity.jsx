import { recentActivity } from '../../constants/userManagementData/recentActivityData';
export function RecentUserActivity() {
  return (
    <div className="bg-white px-6 py-4 rounded-xl border shadow-sm mt-4 ">
      <h3 className="text-lg font-semibold">Recent User Activity</h3>
      <p className="text-sm text-tertiary mb-4">Latest user actions for audit compliance</p>
      <div className="space-y-4 ">
        {recentActivity.map((item, i) => (
          <div key={i} className="flex justify-between border-b pb-3 last:border-b-0">
            <div>
              <p className="text-sm  text-secondary">{item.user}</p>
              <p className="text-xs text-secondary">{item.action}</p>
            </div>
            <span className="text-xs text-tertiary whitespace-nowrap">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
