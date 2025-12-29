import { useRef } from 'react';
import useClickOutside from '../../hooks/useClickOutside';
import { statusColor } from '../../constants/providerRequestData/statusColor';
export default function SearchResults({
  results,
  actionOpenIndex,
  setActionOpenIndex,
  scoreColor,
  handleView,
  openRequestAccessModal,
}) {
  const actionRefs = useRef({});
  useClickOutside({ current: actionRefs.current[actionOpenIndex] }, () => setActionOpenIndex(null));
  return (
    <div className="bg-white p-6 rounded-lg border shadow">
      <h3 className="text-lg font-semibold">Search Results</h3>
      <p className="text-sm text-tertiary mb-4">{results.length} providers found</p>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm text-left">
          <thead className="border-b text-secondary bg-tertiary/10">
            <tr>
              <th className="p-3">Provider Name</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3">Readiness Score</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {results.map((p, i) => (
              <tr key={i} className="border-b">
                <td className="p-3 text-tertiary">{p.name}</td>
                <td className="p-3 text-tertiary">{p.role}</td>
                <td className="p-3">
                  <span className={`px-3 py-1 text-xs rounded-full ${statusColor[p.status]}`}>{p.status}</span>
                </td>
                <td className="p-3">
                  <span className={`px-3 py-1 text-xs rounded-full ${scoreColor(p.score)}`}>{p.score}%</span>
                </td>
                <td className="relative py-3 px-3 text-right" ref={(el) => (actionRefs.current[i] = el)}>
                  <button className="p-1" onClick={() => setActionOpenIndex(actionOpenIndex === i ? null : i)}>
                    <img src="/Dashboard/movesVertical.svg" alt="Three dots icon" />
                  </button>
                  {actionOpenIndex === i && (
                    <div className="text-secondary absolute right-[30%] top-[-8%] w-28 bg-white shadow-lg rounded-lg border z-30 text-sm text-left">
                      <p
                        onClick={() => openRequestAccessModal(p)}
                        className="flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-appBg/20 rounded-t-lg"
                      >
                        Request Access
                      </p>
                      <p
                        onClick={() => handleView(p)}
                        className="flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-appBg/20 rounded-b-lg"
                      >
                        View
                      </p>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
