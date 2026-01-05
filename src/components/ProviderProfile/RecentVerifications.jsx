import { data } from '../../constants/providerProfile/recentVerifications';
export default function RecentVerifications() {
  return (
    <div className="w-full p-4 mt-4 bg-white border shadow-sm rounded-xl lg:p-6">
      <h2 className="mb-4 text-lg font-semibold text-secondary">Recent Verifications</h2>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between bg-[#92949F14]/10 p-4 rounded-lg w-full">
            <div className="flex items-center gap-3">
              <img src="/ProviderProfile/totalDocuments.svg" alt="totalDocuments" />
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-tertiary">Last verified: {item.date}</p>
              </div>
            </div>
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${
                item.status === 'Verified' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-700'
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
