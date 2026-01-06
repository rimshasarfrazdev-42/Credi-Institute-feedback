import React, { useEffect, useRef, useState } from "react";
import WelcomeBanner from "../DashBoard/WelcomeBanner";

const LegalAndConsentManagementContainer = ({
  legalInfoContent,
  consentLogsContent,
}) => {
  const [activeTab, setActiveTab] = useState("Legal Information");

  // scrollable tabs on mobile
  const tabsContainerRef = useRef(null);

  const tabs = [
    { id: "Legal Information", label: "Legal Information" },
    { id: "Consent Logs", label: "Consent Logs" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "Legal Information":
        return legalInfoContent;
      case "Consent Logs":
        return consentLogsContent;
      default:
        return legalInfoContent;
    }
  };

  // auto-scroll active tab into view (mobile)
  useEffect(() => {
    const el = document.getElementById(`tab-${activeTab}`);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeTab]);

  return (
    <>
      <WelcomeBanner
        heading="Legal & Consent Management"
        subHeading="Review and accept all compliance and policy documents required for your credentialing process."
      />

      <div className="w-full mt-4">
        {/* Tabs header */}
        <div className="border-slate-200">
          <div
            ref={tabsContainerRef}
            className="overflow-x-auto lg:overflow-visible"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <div className="flex items-center gap-1 p-1 border bg-tertiary/10 border-tertiary/10 rounded-t-xl w-max lg:w-fit lg:flex-wrap lg:gap-2 lg:p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "bg-white text-secondary shadow-sm"
                      : "text-subtext opacity-70 hover:opacity-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab content */}
        <div className="relative w-full p-4 bg-white border shadow-sm border-tertiary/20 rounded-b-xl">
          {renderContent()}
        </div>
      </div>
    </>
  );
};

export default LegalAndConsentManagementContainer;
