import { pendingRequestsData } from '../../constants/providerRequestData/pendingRequests';
const PendingRequests = () => {
  return (
    <div className="bg-white p-4">
      <h3 className="text-lg font-semibold mb-4">Pending Requests</h3>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm text-left">
          <thead className="border-b text-secondary bg-tertiary/10">
            <tr>
              <th className="p-3">Provider Name</th>
              <th className="p-3">Request Date</th>
              <th className="p-3">Access Type</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {pendingRequestsData.map((p, i) => (
              <tr key={i} className="border-b">
                <td className="p-3 text-tertiary">{p.name}</td>
                <td className="p-3 text-tertiary">{p.RequestDate}</td>
                <td className="p-3">
                  <span className="p-3 text-tertiary">{p.AccessType}</span>
                </td>
                <td className="p-3">
                  <span className={`px-3 py-1 text-xs rounded-full bg-[#D7AE0B]/10 font-semibold text-[#D7AE0B]`}>
                    {p.Status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default PendingRequests;
