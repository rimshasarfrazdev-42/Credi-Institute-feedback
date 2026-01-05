import { useRef } from "react";
import useClickOutside from "../../hooks/useClickOutside";
import { statusColor } from "../../constants/providerRequestData/statusColor";

export default function SearchResults({
  results = [],
  actionOpenIndex,
  setActionOpenIndex,
  scoreColor,
  handleView,
  openRequestAccessModal,
}) {
  const actionRefs = useRef({});

  useClickOutside(
    { current: actionRefs.current[actionOpenIndex] },
    () => setActionOpenIndex(null)
  );

  const ActionMenu = ({ provider, index }) => (
    <>
      {actionOpenIndex === index && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 text-sm bg-white border rounded-md shadow-lg top-full w-44 border-slate-200 text-secondary"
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
      )}
    </>
  );

  return (
    <div className="p-4 bg-white border rounded-lg shadow sm:p-6">
      <h3 className="text-lg font-semibold">Search Results</h3>
      <p className="mb-4 text-sm text-tertiary">{results.length} providers found</p>

      {/* ✅ MOBILE: Card Layout */}
      <div className="space-y-3 sm:hidden">
        {results.map((p, i) => (
          <div key={p.id ?? `${p.name}-${i}`} className="p-4 border rounded-xl bg-gray-50/30">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate text-secondary">{p.name}</p>
                <p className="text-xs truncate text-tertiary">{p.role}</p>
              </div>

              <div className="relative shrink-0" ref={(el) => (actionRefs.current[i] = el)}>
                <button
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded hover:bg-slate-100"
                  onClick={() => setActionOpenIndex(actionOpenIndex === i ? null : i)}
                  aria-haspopup="menu"
                  aria-expanded={actionOpenIndex === i}
                  aria-label="Open actions"
                >
                  <img src="/Dashboard/movesVertical.svg" alt="Actions" className="w-5 h-5" />
                </button>

                <ActionMenu provider={p} index={i} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div>
                <p className="text-xs text-tertiary">Status</p>
                <span className={`inline-flex px-3 py-1 text-xs rounded-full ${statusColor[p.status]}`}>
                  {p.status}
                </span>
              </div>

              <div>
                <p className="text-xs text-tertiary">Readiness Score</p>
                <span className={`inline-flex px-3 py-1 text-xs rounded-full ${scoreColor(p.score)}`}>
                  {p.score}%
                </span>
              </div>
            </div>
          </div>
        ))}

        {!results.length && (
          <div className="p-4 text-center border rounded-xl text-tertiary">
            No providers found.
          </div>
        )}
      </div>

      {/* ✅ TABLET + DESKTOP: Table Layout */}
      <div className="hidden overflow-hidden border rounded-lg sm:block">
        <div className="w-full overflow-x-auto">
          <table className="min-w-[720px] w-full text-sm text-left">
            <thead className="border-b text-secondary bg-tertiary/10">
              <tr>
                <th className="p-3 whitespace-nowrap">Provider Name</th>
                <th className="p-3 whitespace-nowrap">Role</th>
                <th className="p-3 whitespace-nowrap">Status</th>
                <th className="p-3 whitespace-nowrap">Readiness Score</th>
                <th className="p-3 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>

            <tbody>
              {results.map((p, i) => (
                <tr key={p.id ?? `${p.name}-${i}`} className="border-b last:border-none">
                  <td className="p-3 text-tertiary whitespace-nowrap">{p.name}</td>
                  <td className="p-3 text-tertiary whitespace-nowrap">{p.role}</td>
                  <td className="p-3 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs rounded-full ${statusColor[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs rounded-full ${scoreColor(p.score)}`}>
                      {p.score}%
                    </span>
                  </td>

                  <td className="relative p-3 text-right whitespace-nowrap" ref={(el) => (actionRefs.current[i] = el)}>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center p-2 rounded hover:bg-slate-100"
                      onClick={() => setActionOpenIndex(actionOpenIndex === i ? null : i)}
                      aria-haspopup="menu"
                      aria-expanded={actionOpenIndex === i}
                      aria-label="Open actions"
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
                    No providers found.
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
