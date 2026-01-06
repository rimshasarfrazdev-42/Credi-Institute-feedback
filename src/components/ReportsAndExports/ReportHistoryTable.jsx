import { useEffect, useRef, useState } from 'react';
import ReportActionsMenu from './ReportActionsMenu';
import { REPORT_HISTORY } from '../../constants/reporsAndExports/reportConstants';
import NoDataComponent from '../shared/noDataComponent';

export default function ReportHistoryTable() {
  const [openIndex, setOpenIndex] = useState(null);

  // refs for each row action cell (for click outside)
  const refs = useRef({});

  // ✅ Close on outside click
  useEffect(() => {
    const onDocMouseDown = (e) => {
      if (openIndex === null) return;

      const el = refs.current[openIndex];
      if (!el) return;

      // if click happened outside the open row actions cell, close
      if (!el.contains(e.target)) setOpenIndex(null);
    };

    document.addEventListener('mousedown', onDocMouseDown);
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, [openIndex]);

  // ✅ Toggle fix (prevents "close then immediately reopen")
  const toggleMenu = (i) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  // ✅ Consistent button sizing
  const btnBase =
    'inline-flex items-center justify-center rounded-lg text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-primary/30';
  const btnSize = 'h-9 px-4'; // smaller + consistent height
  const btnPrimary = 'bg-primary text-white hover:opacity-95';

  return (
    <div className="p-4 bg-white border shadow-sm rounded-xl sm:p-6">
      {/* ✅ Header layout: title+desc left, button right aligned with title */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        {/* Title + description */}
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-secondary sm:text-lg">Report History</h3>
          <p className="mt-1 text-sm text-tertiary">View and download previously generated reports</p>
        </div>

        {/* Download button */}
        <div className="flex justify-start sm:justify-end">
          <button className={`${btnBase} ${btnSize} ${btnPrimary} w-half sm:w-auto`}>Download History</button>
        </div>
      </div>

      {/* Mobile scroll wrapper to keep table responsive */}
      <div className="mt-4 overflow-hidden border rounded-xl">
        <div className="-mx-4 overflow-x-auto sm:mx-0">
          <div className="min-w-[880px] px-4 sm:px-0">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="border-b bg-tertiary/10">
                <tr>
                  <th className="p-3 font-semibold whitespace-nowrap">Provider</th>
                  <th className="p-3 font-semibold whitespace-nowrap">Role</th>
                  <th className="p-3 font-semibold whitespace-nowrap">Readiness</th>
                  <th className="p-3 font-semibold whitespace-nowrap">Verification</th>
                  <th className="p-3 font-semibold whitespace-nowrap">Key Docs</th>

                  {/* ✅ Actions heading added */}
                  <th className="p-3 font-semibold text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>

              <tbody>
                {REPORT_HISTORY.map((row, i) => (
                  <tr key={i} className="border-b last:border-none">
                    <td className="p-3 whitespace-nowrap">{row.name}</td>
                    <td className="p-3 whitespace-nowrap">{row.role}</td>
                    <td className="p-3 whitespace-nowrap">{row.ready}</td>

                    <td className="p-3 whitespace-nowrap">
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs ${row.verifyColor}`}>
                        {row.verify}
                      </span>
                    </td>

                    <td className="p-3 whitespace-nowrap">{row.docs}</td>

                    {/* ✅ Actions cell always visible + menu overlays */}
                    <td className="relative p-3 text-right whitespace-nowrap" ref={(el) => (refs.current[i] = el)}>
                      <button
                        type="button"
                        className="inline-flex items-center justify-center p-2 rounded-md hover:bg-slate-100"
                        aria-label="Open actions"
                        aria-haspopup="menu"
                        aria-expanded={openIndex === i}
                        onClick={(e) => {
                          e.stopPropagation(); // ✅ prevents doc handler interference
                          toggleMenu(i);
                        }}
                      >
                        <img src="/Dashboard/movesVertical.svg" alt="more" className="w-5 h-5" />
                      </button>

                      {/* ✅ Ensure menu overlays and doesn't push layout */}
                      <div className="absolute z-50 mt-2 right-2 top-full">
                        <ReportActionsMenu open={openIndex === i} onClose={() => setOpenIndex(null)} />
                      </div>
                    </td>
                  </tr>
                ))}

                {!REPORT_HISTORY?.length && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-tertiary">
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
