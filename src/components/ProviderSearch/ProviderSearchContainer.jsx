import { useEffect, useRef, useState } from "react";
import WelcomeBanner from "../DashBoard/WelcomeBanner";
import SearchResults from "./SearchResults";
import SearchProvider from "./SearchProvider";
import { providerData } from "../../constants/providerRequestData/providerData";
import RequestAccessModal from "../Modals/ProviderSearchAndInvitations/RequestAccessModal";
import SendInvitationModal from "../Modals/ProviderSearchAndInvitations/SendInvitationModal";

const ProviderSearchContainer = ({ activeSharesContent, incomingRequestsContent }) => {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ match tab ids like example (string ids)
  const [activeTab, setActiveTab] = useState("Search Provider");

  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    last4: "",
    state: "",
  });

  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [actionOpenIndex, setActionOpenIndex] = useState(null);
  const [selectedProviderName, setSelectedProviderName] = useState("");

  // ✅ for scrollable tabs (mobile)
  const tabsContainerRef = useRef(null);

  const tabs = [
    {
      id: "Search Provider",
      label: (
        <>
          <img src="/Dashboard/providerSearch.svg" alt="search" className="w-4 h-4" />
          Search Provider
        </>
      ),
    },
    {
      id: "Pending Requests",
      label: (
        <>
          <img src="/ProviderSearch/clock.svg" alt="clock" className="w-4 h-4" />
          Pending Requests
        </>
      ),
    },
  ];

  const openRequestAccessModal = (provider) => {
    setSelectedProviderName(provider.name);
    setIsModalOpen(true);
    setActionOpenIndex(null);
  };

  const handleView = (provider) => {
    console.log("Viewing provider:", provider);
    setActionOpenIndex(null);
  };

  // ✅ numbers only for last4 + max 4 digits
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "last4") {
      const onlyDigits = value.replace(/\D/g, "").slice(0, 4);
      setFilters((prev) => ({ ...prev, last4: onlyDigits }));
      return;
    }

    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    const first = filters.firstName.trim().toLowerCase();
    const last = filters.lastName.trim().toLowerCase();
    const st = filters.state.trim().toLowerCase();
    const last4 = filters.last4.trim();

    const filtered = providerData.filter((p) => {
      const fullName = (p.name || "").toLowerCase();
      const providerState = (p.state || "").toLowerCase();

      const matchFirst = !first || fullName.includes(first);
      const matchLast = !last || fullName.includes(last);

      // if last4 is supposed to match something else, change p.score to correct field
      const matchLast4 = !last4 || String(p.score ?? "").includes(last4);

      const matchState = !st || providerState === st;

      return matchFirst && matchLast && matchLast4 && matchState;
    });

    setResults(filtered);
    setSearched(true);
  };

  const handleClear = () => {
    setFilters({ firstName: "", lastName: "", last4: "", state: "" });
    setResults([]);
    setSearched(false);
  };

  const scoreColor = (score) => {
    if (score >= 80) return "bg-[#22C55E]/10 text-[#22C55E]";
    if (score >= 60) return "bg-[#D7AE0B1A]/10 text-[#D7AE0B]";
    return "bg-[#EF44441A]/10 text-[#EF4444]";
  };

  // ✅ lock body scroll when any modal open
  useEffect(() => {
    document.body.style.overflow = isModalOpen || isInviteModalOpen ? "hidden" : "auto";
  }, [isModalOpen, isInviteModalOpen]);

  // ✅ when tab changes -> auto scroll into view (same as example)
  useEffect(() => {
    const el = document.getElementById(`tab-${activeTab}`);
    if (el) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeTab]);

  const tabContent =
    activeTab === "Search Provider" ? (
      <SearchProvider
        filters={filters}
        handleChange={handleChange}
        handleSearch={handleSearch}
        handleClear={handleClear}
      />
    ) : (
      incomingRequestsContent
    );

  return (
    <>
      <WelcomeBanner
        heading="Provider Search & Invitations"
        subHeading="Search for providers or invite them to share credentials"
        buttonText="Invite Provider"
        openModal={() => setIsInviteModalOpen(true)}
      />

      <div className="w-full mt-4">
        {/*  Tabs header (same UI behavior as ProviderProfileContainer) */}
        <div className="border-slate-200">
          <div className="relative">
            <div
              ref={tabsContainerRef}
              className="overflow-x-auto lg:overflow-visible"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              <div className="flex items-center gap-1 p-1 border w-max flex-nowrap rounded-t-xl border-tertiary/10 bg-tertiary/5 lg:w-fit lg:flex-wrap lg:gap-2 lg:p-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-t-xl border-b-2 px-3 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                      activeTab === tab.id
                        ? "border-slate-200 bg-white rounded-lg text-secondary shadow-sm"
                        : "border-transparent text-secondary opacity-70 hover:opacity-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Tab content container (same as example) */}
        <div className="relative w-full p-2 bg-white border rounded-b-xl ">
          {tabContent}
        </div>
      </div>

      {/* Search Results */}
      {activeTab === "Search Provider" && searched && (
        <div className="mt-6">
          <SearchResults
            results={results}
            actionOpenIndex={actionOpenIndex}
            setActionOpenIndex={setActionOpenIndex}
            scoreColor={scoreColor}
            handleView={handleView}
            openRequestAccessModal={openRequestAccessModal}
          />
        </div>
      )}

      {/* Modals */}
      <RequestAccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        providerName={selectedProviderName}
      />

      <SendInvitationModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onSubmit={(payload) => {
          console.log("Invite payload:", payload);
          setIsInviteModalOpen(false);
        }}
      />
    </>
  );
};

export default ProviderSearchContainer;
