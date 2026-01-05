import { useNavigate } from "react-router-dom";
import { actions } from '../../constants/dashboardData/quickActions';

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full p-4 mt-8 bg-white border shadow-sm lg:p-6 rounded-xl hover:shadow-md border-tertiary/10">
      <h2 className="text-xl font-semibold text-secondary">Quick Actions</h2>
      <p className="mt-1 text-sm text-tertiary">Frequently used functions</p>

      <div className="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-3">
        {actions.map((item, idx) => (
          <div
            key={idx}
            onClick={() => navigate(item.link)}
            className="flex items-center gap-3 p-2 transition bg-white border rounded-lg cursor-pointer hover:shadow-sm"
          >
            <img src={item.icon} alt={`${item.title} icon`} />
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
