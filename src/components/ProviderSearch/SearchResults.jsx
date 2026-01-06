import { useRef } from 'react';
import useClickOutside from '../../hooks/useClickOutside';
import { statusColor } from '../../constants/providerRequestData/statusColor';
import NoDataComponent from '../shared/noDataComponent';

export default function SearchResults({
  results = [],
  actionOpenIndex,
  setActionOpenIndex,
  scoreColor,
  handleView,
  openRequestAccessModal,
}) {
  const actionRefs = useRef({});

  useClickOutside({ current: actionRefs.current[actionOpenIndex] }, () => setActionOpenIndex(null));

  const ActionMenu = ({ provider, index }) => {
    if (actionOpenIndex !== index) return null;

    return (
      <div
        role="menu"
        className="absolute right-0 z-50 mt-2 text-sm bg-white border rounded-md shadow-lg w-44 border-slate-200 text-secondary top-full"
      >
        <button
          type="button"
          role="menuitem"
          className="block w-full px-4 py-2 text-left hover:bg-slate-100"
          onClick={() => {
            openRequestAccessModal(provider);
            setActionOpenIndex(null);
          }}
        >
          Request Access
        </button>

        <button
          type="button"
          role="menuitem"
          className="block w-full px-4 py-2 text-left hover:bg-slate-100"
          onClick={() => {
            handleView(provider);
            setActionOpenIndex(null);
          }}
        >
          View
        </button>
      </div>
    );
  };

  return (
    <div className="p-4 bg-white border rounded-lg shadow sm:p-6">
      <h3 className="text-lg font-semibold">Search Results</h3>
      <p className="mb-4 text-sm text-tertiary">{results.length} providers found</p>

      {/* ✅ One table for ALL screens + mobile horizontal scroll */}
      <div className="overflow-visible border rounded-lg">
        {/* ✅ Outer border stays fixed */}
        <div className="overflow-hidden border rounded-lg">
          {/* ✅ Only internal content scrolls */}
          <div className="w-full overflow-x-auto">
            <table className="min-w-[820px] w-full text-sm text-left border-collapse">
              <thead className="border-b bg-tertiary/10 text-secondary">
                <tr>
                  <th className="p-3 font-semibold whitespace-nowrap">Provider Name</th>
                  <th className="p-3 font-semibold whitespace-nowrap">Role</th>
                  <th className="p-3 font-semibold whitespace-nowrap">Status</th>
                  <th className="p-3 font-semibold whitespace-nowrap">Readiness Score</th>
                  <th className="p-3 font-semibold text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>

              <tbody>
                {results.map((p, i) => (
                  <tr key={p.id ?? `${p.name}-${i}`} className="border-b last:border-none">
                    <td className="p-3 text-tertiary whitespace-nowrap">
                      <span className="block max-w-[260px] truncate sm:max-w-none">{p.name}</span>
                    </td>

                    <td className="p-3 text-tertiary whitespace-nowrap">
                      <span className="block max-w-[220px] truncate sm:max-w-none">{p.role}</span>
                    </td>

                    <td className="p-3 whitespace-nowrap">
                      <span className={`inline-flex px-3 py-1 text-xs rounded-full ${statusColor[p.status]}`}>
                        {p.status}
                      </span>
                    </td>

                    <td className="p-3 whitespace-nowrap">
                      <span className={`inline-flex px-3 py-1 text-xs rounded-full ${scoreColor(p.score)}`}>
                        {p.score}%
                      </span>
                    </td>

                    <td
                      className="relative p-3 text-right whitespace-nowrap"
                      ref={(el) => (actionRefs.current[i] = el)}
                    >
                      <button
                        type="button"
                        className="inline-flex items-center justify-center p-2 rounded hover:bg-slate-100"
                        onClick={() => setActionOpenIndex(actionOpenIndex === i ? null : i)}
                      >
                        <img src="/Dashboard/movesVertical.svg" alt="Actions" className="w-5 h-5" />
                      </button>

                      <ActionMenu provider={p} index={i} />
                    </td>
                  </tr>
                ))}

                {!results.length && (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-tertiary">
                   <NoDataComponent/>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
