import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import useClickOutside from '../../hooks/useClickOutside';
import { EXPORT_OPTIONS, FILTER_OPTIONS } from '../../constants/reporsAndExports/reportConstants';
export default function GenerateReportCard() {
  const [exportOpen, setExportOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [exportType, setExportType] = useState('PDF');
  const [filter, setFilter] = useState('All providers');
  const exportRef = useRef(null);
  const filterRef = useRef(null);
  useClickOutside(exportRef, () => setExportOpen(false));
  useClickOutside(filterRef, () => setFilterOpen(false));
  const Dropdown = ({ label, value, options, open, onToggle, onSelect, refEl }) => (
    <div ref={refEl}>
      <label className="text-base font-medium text-secondary">{label}</label>
      <div
        onClick={onToggle}
        className="flex items-center justify-between w-full px-3 py-2 mt-1 text-sm border rounded-lg cursor-pointer"
      >
        <span>{value}</span>
        <ChevronDown className="w-4 h-4 text-tertiary" />
      </div>
      {open && (
        <div className="mt-1 bg-white border rounded-lg shadow-md">
          {options.map((opt) => (
            <div key={opt} onClick={() => onSelect(opt)} className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100">
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
  return (
    <div className="p-6 bg-white border shadow-sm rounded-xl">
      <div className="flex gap-2">
        <img src="/ReportsAndExports/documents.svg" alt="doc" />
        <h3 className="font-semibold">Generate New Report</h3>
      </div>
      <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-2">
        <div>
          <label className="text-base font-medium">Start Date</label>
          <input className="w-full px-3 py-2 mt-1 text-sm border rounded-lg" placeholder="MM/DD/YYYY" />
        </div>
        <div>
          <label className="text-base font-medium">End Date</label>
          <input className="w-full px-3 py-2 mt-1 text-sm border rounded-lg" placeholder="MM/DD/YYYY" />
        </div>
        <Dropdown
          label="Readiness Filter"
          value={filter}
          options={FILTER_OPTIONS}
          open={filterOpen}
          onToggle={() => setFilterOpen(!filterOpen)}
          onSelect={(v) => {
            setFilter(v);
            setFilterOpen(false);
          }}
          refEl={filterRef}
        />
        <Dropdown
          label="Export Format"
          value={exportType}
          options={EXPORT_OPTIONS}
          open={exportOpen}
          onToggle={() => setExportOpen(!exportOpen)}
          onSelect={(v) => {
            setExportType(v);
            setExportOpen(false);
          }}
          refEl={exportRef}
        />
      </div>
      <button className="px-5 py-2 mt-5 text-sm text-white rounded-lg bg-primary">Generate Report</button>
    </div>
  );
}
