import { useEffect, useRef, useState } from "react";
import WelcomeBanner from "../DashBoard/WelcomeBanner";
import Overview from "./Overview";
import Documents from "./Documents";
import DocumentPreviewModal from "../Modals/ProviderProfile/DocumentPreviewModal";
import Affiliations from "./Affiliations";
import LicensesBoardCertifications from "./LicensesBoardCertifications";

const ProviderProfileContainer = () => {
  const [activeTab, setActiveTab] = useState("Overview");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);

  // ✅ for scrollable tabs (mobile)
  const tabsContainerRef = useRef(null);

  const percentage = 95;
  const pathLength = 251.33;
  const strokeDashoffset = pathLength * (1 - percentage / 100);

  const tabs = [
    { id: "Overview", label: "Overview" },
    { id: "Documents", label: "Documents" },
    { id: "Affiliations", label: "Affiliations" },
    { id: "Licenses & Certifications", label: "Licenses & Certifications" },
  ];

  const handleView = (doc) => {
    setSelectedDoc(doc);
    setPreviewOpen(true);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "Overview":
        return <Overview />;

      case "Documents":
        return <Documents onView={handleView} />;

      case "Affiliations":
        return (
          <Affiliations
            data={[
              { facility: "Memorial Hospital", role: "Attending Physician", start: "Jan 2020", end: "Present" },
              { facility: "City Medical Center", role: "Consulting Physician", start: "Mar 2021", end: "Present" },
              { facility: "Community Health Clinic", role: "Staff Physician", start: "Jun 2018", end: "Dec 2019" },
            ]}
          />
        );

      case "Licenses & Certifications":
        return (
          <LicensesBoardCertifications
            data={[
              {
                license: "A123456",
                state: "CA",
                board: "Medical Board of California",
                status: "Active",
                expiry: "2026-12-31",
              },
              {
                license: "NY987654",
                state: "NY",
                board: "New York State Education Department",
                status: "Active",
                expiry: "2027-03-31",
              },
              {
                license: "ABIM-89012",
                state: "CA",
                board: "Medical Board of California",
                status: "Active",
                expiry: "2026-12-31",
              },
            ]}
          />
        );

      default:
        return <Overview />;
    }
  };

  //  lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = previewOpen ? "hidden" : "auto";
  }, [previewOpen]);

  // when tab changes -> auto scroll into view (same as your AccountSettings)
  useEffect(() => {
    const el = document.getElementById(`tab-${activeTab}`);
    if (el) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeTab]);

  // (Optional) scroll buttons helper (same logic as your AccountSettings)
  const scrollTabs = (direction = "right") => {
    if (!tabsContainerRef.current) return;
    const container = tabsContainerRef.current;
    const scrollAmount = 180;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <>
      <WelcomeBanner heading="Dr. Sarah Johnson" subHeading="Physician - Internal Medicine">
        <div className="relative flex items-center justify-center">
          <svg viewBox="0 0 200 120" className="w-full max-w-[160px]" aria-hidden="true">
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>

            <path
              d="M20 100 A80 80 0 0 1 180 100"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="13"
              strokeLinecap="round"
            />

            <path
              d="M20 100 A80 80 0 0 1 180 100"
              fill="none"
              stroke="url(#gaugeGradient)"
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          <div className="absolute top-[60%] -translate-y-1/2 flex flex-col items-center">
            <span className="text-2xl font-semibold text-black">{percentage}%</span>
            <span className="mt-1 text-sm font-medium text-tertiary">Overall Readiness</span>
          </div>
        </div>
      </WelcomeBanner>

      <div className="w-full h-full mt-4">
        {/*  Tabs header (responsive like AccountSettings) */}
        <div className="border-slate-200">
          <div className="relative">
            {/* Optional scroll buttons (same style as your example) */}
            {/* <button
              type="button"
              onClick={() => scrollTabs("left")}
              className="absolute z-10 px-2 py-1 -translate-y-1/2 rounded-full shadow-sm left-1 top-1/2 bg-white/90 text-slate-600 ring-1 ring-slate-200 lg:hidden"
              aria-label="Scroll tabs left"
            >
              ‹
            </button> */}

            <div
              ref={tabsContainerRef}
              className="overflow-x-auto lg:overflow-visible"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              <div className="flex items-center gap-1 p-1 border flex-nowrap bg-tertiary/5 border-tertiary/10 rounded-t-xl w-max lg:w-fit lg:flex-wrap lg:gap-2 lg:p-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-2 px-3 sm:px-4 py-2 mb-[-1px] rounded-t-xl border-b-2 text-xs sm:text-sm whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? "border-slate-200 bg-white rounded-lg text-secondary font-semibold shadow-sm"
                        : "border-transparent text-secondary font-semibold opacity-70 hover:opacity-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* <button
              type="button"
              onClick={() => scrollTabs("right")}
              className="absolute z-10 px-2 py-1 -translate-y-1/2 rounded-full shadow-sm right-1 top-1/2 bg-white/90 text-slate-600 ring-1 ring-slate-200 lg:hidden"
              aria-label="Scroll tabs right"
            >
              ›
            </button> */}
          </div>
        </div>

        {/* Tab content */}
        <div className="relative w-full px-4 pb-4 bg-white border rounded-b-xl">
          {renderTabContent()}
        </div>
      </div>

      <DocumentPreviewModal open={previewOpen} onClose={() => setPreviewOpen(false)} document={selectedDoc} />
    </>
  );
};

export default ProviderProfileContainer;
