import { useMemo, useRef, useState } from "react";
import { ChevronDown, Calendar } from "lucide-react";
import useClickOutside from "../../hooks/useClickOutside";
import {
  EXPORT_OPTIONS,
  FILTER_OPTIONS,
} from "../../constants/reporsAndExports/reportConstants";

const DATE_RE = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;

function isValidMmDdYyyy(value) {
  if (!DATE_RE.test(value)) return false;

  const [mmStr, ddStr, yyyyStr] = value.split("/");
  const mm = Number(mmStr);
  const dd = Number(ddStr);
  const yyyy = Number(yyyyStr);

  const d = new Date(yyyy, mm - 1, dd);
  return (
    d.getFullYear() === yyyy &&
    d.getMonth() === mm - 1 &&
    d.getDate() === dd
  );
}

function mmddyyyyToISO(value) {
  const [mm, dd, yyyy] = value.split("/");
  return `${yyyy}-${mm}-${dd}`;
}

function isoToMmddyyyy(value) {
  if (!value) return "";
  const [yyyy, mm, dd] = value.split("-");
  return `${mm}/${dd}/${yyyy}`;
}

function formatDateInputMmDdYyyy(raw) {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  const mm = digits.slice(0, 2);
  const dd = digits.slice(2, 4);
  const yyyy = digits.slice(4, 8);

  if (digits.length <= 2) return mm;
  if (digits.length <= 4) return `${mm}/${dd}`;
  return `${mm}/${dd}/${yyyy}`;
}

const Dropdown = ({
  label,
  value,
  options,
  open,
  onToggle,
  onSelect,
  refEl,
}) => (
  <div className="relative" ref={refEl}>
    <label className="text-xs font-medium text-secondary">{label}</label>

    <button
      type="button"
      onClick={onToggle}
      className="flex items-center justify-between w-full px-3 py-2 mt-1 text-sm transition bg-white border rounded-md outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      aria-haspopup="listbox"
      aria-expanded={open}
    >
      <span className="truncate text-tertiary">{value}</span>
      <ChevronDown className="w-4 h-4 text-tertiary" />
    </button>

    {open && (
      <div className="absolute left-0 z-50 w-full mt-2 overflow-hidden bg-white border rounded-md shadow-lg top-full">
        <div className="overflow-auto max-h-56">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onSelect(opt)}
              className="block w-full px-3 py-2 text-sm text-left hover:bg-gray-100"
              role="option"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    )}
  </div>
);

function DateField({ label, value, onChange, error, onClearError }) {
  const hiddenDateRef = useRef(null);

  const openPicker = () => {
    const el = hiddenDateRef.current;
    if (!el) return;

    // Modern browsers
    if (typeof el.showPicker === "function") el.showPicker();
    else el.click();
  };

  return (
    <div>
      <label className="text-xs font-medium text-secondary">{label}</label>

      <div className="relative mt-1">
        <input
          inputMode="numeric"
          placeholder="MM/DD/YYYY"
          value={value}
          onChange={(e) => {
            onClearError?.();
            onChange(formatDateInputMmDdYyyy(e.target.value));
          }}
          onBlur={() => {
            if (value && !isValidMmDdYyyy(value)) {
              // error shown by parent
            }
          }}
          className={`w-full rounded-md border bg-white px-3 py-2 pr-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 ${
            error ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" : ""
          }`}
        />

        {/* Calendar icon button */}
        <button
          type="button"
          onClick={openPicker}
          className="absolute p-1 -translate-y-1/2 rounded right-2 top-1/2 text-tertiary hover:bg-slate-50"
          aria-label={`${label} calendar`}
        >
          <Calendar className="w-4 h-4" />
        </button>

        {/* Hidden native date input (drives calendar UI) */}
        <input
          ref={hiddenDateRef}
          type="date"
          tabIndex={-1}
          className="absolute inset-0 w-0 h-0 opacity-0 pointer-events-none"
          value={value && isValidMmDdYyyy(value) ? mmddyyyyToISO(value) : ""}
          onChange={(e) => {
            const iso = e.target.value;
            onClearError?.();
            onChange(iso ? isoToMmddyyyy(iso) : "");
          }}
        />
      </div>

      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default function GenerateReportCard() {
  const [exportOpen, setExportOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [exportType, setExportType] = useState("PDF");
  const [filter, setFilter] = useState("All providers");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [errors, setErrors] = useState({ startDate: "", endDate: "", range: "" });

  const exportRef = useRef(null);
  const filterRef = useRef(null);

  useClickOutside(exportRef, () => setExportOpen(false));
  useClickOutside(filterRef, () => setFilterOpen(false));

  const startValid = useMemo(() => (startDate ? isValidMmDdYyyy(startDate) : false), [startDate]);
  const endValid = useMemo(() => (endDate ? isValidMmDdYyyy(endDate) : false), [endDate]);

  const rangeValid = useMemo(() => {
    if (!startValid || !endValid) return false;
    const s = new Date(mmddyyyyToISO(startDate));
    const e = new Date(mmddyyyyToISO(endDate));
    return s <= e;
  }, [startDate, endDate, startValid, endValid]);

  const validateAll = () => {
    const next = { startDate: "", endDate: "", range: "" };

    if (!startDate) next.startDate = "Start date is required.";
    else if (!isValidMmDdYyyy(startDate)) next.startDate = "Use MM/DD/YYYY (valid date).";

    if (!endDate) next.endDate = "End date is required.";
    else if (!isValidMmDdYyyy(endDate)) next.endDate = "Use MM/DD/YYYY (valid date).";

    if (
      startDate &&
      endDate &&
      isValidMmDdYyyy(startDate) &&
      isValidMmDdYyyy(endDate)
    ) {
      const s = new Date(mmddyyyyToISO(startDate));
      const e = new Date(mmddyyyyToISO(endDate));
      if (s > e) next.range = "Start date must be before or equal to end date.";
    }

    setErrors(next);
    return !next.startDate && !next.endDate && !next.range;
  };

  const handleGenerate = () => {
    const ok = validateAll();
    if (!ok) return;

    console.log("Generate report payload:", {
      startDate,
      endDate,
      filter,
      exportType,
    });
  };

  const btnBase =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60 disabled:cursor-not-allowed";
  const btnSize = "h-9 px-4"; // matches screenshot-like compact button
  const btnPrimary = "bg-primary text-white hover:opacity-95";

  return (
    <div className="p-4 bg-white border shadow-sm rounded-xl sm:p-6">
      <div className="flex items-center gap-2">
        <img src="/ReportsAndExports/documents.svg" alt="doc" />
        <h3 className="text-sm font-semibold text-secondary sm:text-base">
          Generate New Report
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-2">
        <DateField
          label="Start Date"
          value={startDate}
          onChange={setStartDate}
          error={errors.startDate}
          onClearError={() => setErrors((p) => ({ ...p, startDate: "", range: "" }))}
        />

        <DateField
          label="End Date"
          value={endDate}
          onChange={setEndDate}
          error={errors.endDate}
          onClearError={() => setErrors((p) => ({ ...p, endDate: "", range: "" }))}
        />

        <Dropdown
          label="Readiness Filter"
          value={filter}
          options={FILTER_OPTIONS}
          open={filterOpen}
          onToggle={() => {
            setFilterOpen((v) => !v);
            setExportOpen(false);
          }}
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
          onToggle={() => {
            setExportOpen((v) => !v);
            setFilterOpen(false);
          }}
          onSelect={(v) => {
            setExportType(v);
            setExportOpen(false);
          }}
          refEl={exportRef}
        />
      </div>

      {errors.range && <p className="mt-3 text-xs text-red-600">{errors.range}</p>}

      {/* like screenshot: button under fields, left aligned */}
      <div className="flex mt-4">
        <button
          type="button"
          className={`${btnBase} ${btnSize} ${btnPrimary}`}
          onClick={handleGenerate}
          disabled={!startDate || !endDate || !startValid || !endValid || !rangeValid}
        >
          Generate Report
        </button>
      </div>
    </div>
  );
}
