import NoDataComponent from "../shared/noDataComponent";

export default function Affiliations({ data = [] }) {
  return (
    <div className="mt-4 bg-white sm:p-2">
      <h3 className="mb-4 text-base font-semibold md:text-xl">Hospital Affiliations</h3>

      {/* ✅ Mobile / Tablet: Card Layout */}
      <div className="space-y-3 lg:hidden">
        {data.map((item, i) => (
          <div key={i} className="p-4 border rounded-xl bg-gray-50/30">
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-secondary">{item.facility}</p>
              <p className="text-sm text-tertiary">{item.role}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div>
                <p className="text-xs text-tertiary">Start Date</p>
                <p className="text-secondary">{item.start}</p>
              </div>

              <div>
                <p className="text-xs text-tertiary">End Date</p>
                <p
                  className={`${
                    item.end === "Present"
                      ? "text-green-600 font-medium"
                      : "text-secondary"
                  }`}
                >
                  {item.end}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Desktop: Table Layout */}
      <div className="hidden overflow-hidden border lg:block rounded-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[650px]">
            <thead className="border-b bg-tertiary/10 text-secondary">
              <tr>
                <th className="p-3 whitespace-nowrap">Facility Name</th>
                <th className="p-3 whitespace-nowrap">Role</th>
                <th className="p-3 whitespace-nowrap">Start Date</th>
                <th className="p-3 whitespace-nowrap">End Date</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, i) => (
                <tr key={i} className="border-b last:border-none">
                  <td className="p-3 text-tertiary">{item.facility}</td>
                  <td className="p-3 text-tertiary">{item.role}</td>
                  <td className="p-3 text-tertiary">{item.start}</td>
                  <td className="p-3">
                    <span
                      className={`${
                        item.end === "Present"
                          ? "text-green-600 font-medium"
                          : "text-tertiary"
                      }`}
                    >
                      {item.end}
                    </span>
                  </td>
                </tr>
              ))}

              {!data.length && (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-tertiary">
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
}
