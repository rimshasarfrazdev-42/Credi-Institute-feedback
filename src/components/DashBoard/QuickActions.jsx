import { actions } from '../../constants/dashboardData/quickActions';
export default function QuickActions() {
  return (
    <div className="flex flex-col w-full h-full p-6 mt-8 bg-white border shadow-sm rounded-xl hover:shadow-md border-tertiary/10">
      <h2 className="text-xl font-semibold text-black">Quick Actions</h2>
      <p className="text-sm text-tertiary mt-1">Frequently used functions</p>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {actions.map((item, idx) => (
          <div
            key={idx}
            className="border rounded-lg p-2 flex items-center gap-3 hover:shadow-sm transition bg-white cursor-pointer"
          >
            <img src={item.icon} alt="icon" />
            <div>
              <p className="text-[15px] font-medium text-subtext">{item.title}</p>
              <p className="text-[12px] text-tertiary">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
