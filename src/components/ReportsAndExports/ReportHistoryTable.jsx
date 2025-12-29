import { useRef, useState } from 'react';
import ReportActionsMenu from './ReportActionsMenu';
import { REPORT_HISTORY } from '../../constants/reporsAndExports/reportConstants';

export default function ReportHistoryTable() {
  const [openIndex, setOpenIndex] = useState(null);
  const refs = useRef({});
  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg">Report History</h3>
          <p className="text-sm text-tertiary">View and download previously generated reports</p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm">
          Download History
        </button>
      </div>
      <div className="border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-tertiary/10 border-b">
            <tr>
              {['Provider', 'Role', 'Readiness', 'Verification', 'Key Docs', ''].map((h) => (
                <th key={h} className="p-3 text-left font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {REPORT_HISTORY.map((row, i) => (
              <tr key={i} className="border-b">
                <td className="p-3">{row.name}</td>
                <td className="p-3">{row.role}</td>
                <td className="p-3">{row.ready}</td>
                <td className="p-3">
                  <span className={`px-3 py-1 rounded-full text-xs ${row.verifyColor}`}>
                    {row.verify}
                  </span>
                </td>
                <td className="p-3">{row.docs}</td>
                <td className="relative p-3 text-right" ref={(el) => (refs.current[i] = el)}>
                  <button onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                    <img src="/Dashboard/movesVertical.svg" alt="more" />
                  </button>
                  <ReportActionsMenu
                    open={openIndex === i}
                    onClose={() => setOpenIndex(null)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
