import NoDataComponent from "../shared/noDataComponent";

export default function LicensesBoardCertifications({ data = [] }) {
  return (
    <div className="mt-4 bg-white sm:p-2">
      <h3 className="mb-4 text-base font-semibold md:text-xl">
        Licenses & Board Certifications
      </h3>

      {/* Mobile / Tablet: Card Layout */}
      <div className="space-y-3 lg:hidden">
        {data.map((item, i) => (
          <div key={i} className="p-4 border rounded-xl bg-gray-50/30">
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-secondary">
                {item.license}
              </p>
              <p className="text-xs text-tertiary">
                {item.board}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div>
                <p className="text-xs text-tertiary">State</p>
                <p className="text-secondary">{item.state}</p>
              </div>

              <div>
                <p className="text-xs text-tertiary">Status</p>
                <span className="inline-flex px-3 py-1 text-xs font-medium text-green-600 bg-green-100 rounded-full">
                  {item.status}
                </span>
              </div>

              <div className="col-span-2">
                <p className="text-xs text-tertiary">Expiry Date</p>
                <p className="text-secondary">{item.expiry}</p>
              </div>
            </div>
          </div>
        ))}

        {!data.length && (
          <div className="p-4 text-center border rounded-xl text-tertiary">
         <NoDataComponent/>
          </div>
        )}
      </div>

      {/* ✅ Desktop: Table Layout */}
      <div className="hidden overflow-hidden border lg:block rounded-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[750px]">
            <thead className="border-b bg-tertiary/10 text-secondary">
              <tr>
                <th className="p-3 whitespace-nowrap">License Number</th>
                <th className="p-3 whitespace-nowrap">State</th>
                <th className="p-3 whitespace-nowrap">Board</th>
                <th className="p-3 whitespace-nowrap">Status</th>
                <th className="p-3 whitespace-nowrap">Expiry Date</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, i) => (
                <tr key={i} className="border-b last:border-none">
                  <td className="p-3 text-tertiary">{item.license}</td>
                  <td className="p-3 text-tertiary">{item.state}</td>
                  <td className="p-3 text-tertiary">{item.board}</td>
                  <td className="p-3">
                    <span className="px-3 py-1 text-xs font-medium text-green-600 bg-green-100 rounded-full">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 text-tertiary">{item.expiry}</td>
                </tr>
              ))}

              {!data.length && (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-tertiary">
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
