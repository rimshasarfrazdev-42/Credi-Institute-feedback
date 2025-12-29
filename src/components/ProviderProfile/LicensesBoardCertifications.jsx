export default function LicensesBoardCertifications({ data }) {
  return (
    <div className="bg-white p-4 ">
      <h3 className="text-base font-semibold mb-4">Licenses & Board Certifications</h3>
      <div className="overflow-hidden border rounded-xl">
        <table className="w-full text-sm text-left">
          <thead className="bg-tertiary/10 text-secondary border-b">
            <tr>
              <th className="p-3">License Number</th>
              <th className="p-3">State</th>
              <th className="p-3">Board</th>
              <th className="p-3">Status</th>
              <th className="p-3">Expiry Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <tr key={i} className="border-b">
                <td className="p-3 text-tertiary">{item.license}</td>
                <td className="p-3 text-tertiary">{item.state}</td>
                <td className="p-3 text-tertiary">{item.board}</td>
                <td className="p-3">
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">{item.status}</span>
                </td>
                <td className="p-3 text-tertiary">{item.expiry}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
