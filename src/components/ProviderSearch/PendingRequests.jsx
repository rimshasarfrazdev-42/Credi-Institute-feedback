import { pendingRequestsData } from "../../constants/providerRequestData/pendingRequests";
import NoDataComponent from "../shared/noDataComponent";

const PendingRequests = () => {
  return (
    <div className="p-4 bg-white">
      <h3 className="mb-4 text-lg font-semibold">Pending Requests</h3>

      {/* ✅ Outer border fixed */}
      <div className="overflow-hidden border rounded-lg">
        {/* ✅ Only internal content scrolls */}
        <div className="w-full overflow-x-auto">
          <table className="min-w-[720px] w-full text-sm text-left border-collapse">
            <thead className="border-b bg-tertiary/10 text-secondary">
              <tr>
                <th className="px-4 py-2 font-semibold whitespace-nowrap sm:p-3">
                  Provider Name
                </th>
                <th className="px-4 py-2 font-semibold whitespace-nowrap sm:p-3">
                  Request Date
                </th>
                <th className="px-4 py-2 font-semibold whitespace-nowrap sm:p-3">
                  Access Type
                </th>
                <th className="px-4 py-2 font-semibold whitespace-nowrap sm:p-3">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {pendingRequestsData.map((p, i) => (
                <tr key={i} className="border-b last:border-none">
                  <td className="px-4 py-2 text-tertiary whitespace-nowrap sm:p-3">
                    <span className="block max-w-[260px] truncate sm:max-w-none">
                      {p.name}
                    </span>
                  </td>

                  <td className="px-4 py-2 text-tertiary whitespace-nowrap sm:p-3">
                    {p.RequestDate}
                  </td>

                  <td className="px-4 py-2 text-tertiary whitespace-nowrap sm:p-3">
                    <span className="block max-w-[220px] truncate sm:max-w-none">
                      {p.AccessType}
                    </span>
                  </td>

                  <td className="px-4 py-2 whitespace-nowrap sm:p-3">
                    <span className="inline-flex rounded-full bg-[#D7AE0B]/10 px-3 py-1 text-xs font-semibold text-[#D7AE0B]">
                      {p.Status}
                    </span>
                  </td>
                </tr>
              ))}

              {!pendingRequestsData?.length && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-tertiary">
                   <NoDataComponent/>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PendingRequests;
