export default function Affiliations({ data }) {
  return (
    <div className="bg-white p-5 ">
      <h3 className="text-base font-semibold mb-4">Hospital Affiliations</h3>
      <div className="overflow-hidden border rounded-xl">
        <table className="w-full text-sm text-left">
          <thead className="bg-tertiary/10 text-secondary border-b">
            <tr>
              <th className="p-3">Facility Name</th>
              <th className="p-3">Role</th>
              <th className="p-3">Start Date</th>
              <th className="p-3">End Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <tr key={i} className="border-b">
                <td className="p-3 text-tertiary">{item.facility}</td>
                <td className="p-3 text-tertiary">{item.role}</td>
                <td className="p-3 text-tertiary">{item.start}</td>
                <td className="p-3">
                  <span className={`${item.end === 'Present' ? 'text-green-600 font-medium' : 'text-tertiary'}`}>
                    {item.end}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
