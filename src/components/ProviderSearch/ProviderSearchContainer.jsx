import { useEffect, useState } from 'react';
import WelcomeBanner from '../DashBoard/WelcomeBanner';
import SearchResults from './SearchResults';
import SearchProvider from './SearchProvider';
import { providerData } from '../../constants/providerRequestData/providerData';
import RequestAccessModal from '../Modals/ProviderSearchAndInvitations/RequestAccessModal';
import SendInvitationModal from '../Modals/ProviderSearchAndInvitations/SendInvitationModal';
const ProviderSearchContainer = ({ activeSharesContent, incomingRequestsContent }) => {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('active');
  const [filters, setFilters] = useState({ firstName: '', lastName: '', last4: '', state: '' });
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [actionOpenIndex, setActionOpenIndex] = useState(null);
  const [selectedProviderName, setSelectedProviderName] = useState('');
  const openRequestAccessModal = (provider) => {
    setSelectedProviderName(provider.name);
    setIsModalOpen(true);
    setActionOpenIndex(null);
  };
  const handleView = (provider) => {
    console.log('Viewing provider:', provider);
    setActionOpenIndex(null);
  };
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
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
    setFilters({ firstName: '', lastName: '', last4: '', state: '' });
    setResults([]);
    setSearched(false);
  };
  const scoreColor = (score) => {
    if (score >= 80) return 'bg-[#22C55E]/10 text-[#22C55E]';
    if (score >= 60) return 'bg-[#D7AE0B1A]/10 text-[#D7AE0B]';
    return 'bg-[#EF44441A]/10 text-[#EF4444]';
  };
  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : 'auto';
  }, [isModalOpen]);
  useEffect(() => {
    document.body.style.overflow = isInviteModalOpen ? 'hidden' : 'auto';
  }, [isInviteModalOpen]);
  const tabContent =
    activeTab === 'active' ? (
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
      <div className="w-full t-4 h">
        <div className="flex items-center p-1 py-2 border w-fit bg-tertiary/5 rounded-t-xl border-tertiary/10">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-2 py-2 rounded-lg flex gap-2 ${activeTab === 'active' ? 'bg-white shadow-sm' : 'opacity-45'}`}
          >
            <img src="/Dashboard/providerSearch.svg" alt="clock" />
            Search Provider
          </button>
          <button
            onClick={() => setActiveTab('incoming')}
            className={`px-2 py-2 rounded-lg flex gap-2 ${activeTab === 'incoming' ? 'bg-white shadow-sm' : 'opacity-45'}`}
          >
            <img src="/ProviderSearch/clock.svg" alt="clock" />
            Pending Requests
          </button>
        </div>
        <div className="relative w-full p-2 bg-white border rounded-b-xl">{tabContent}</div>
      </div>
      {activeTab === 'active' && searched && (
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
      <RequestAccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        providerName={selectedProviderName}
      />
      <SendInvitationModal isOpen={isInviteModalOpen} onClose={() => setIsInviteModalOpen(false)} />
    </>
  );
};
export default ProviderSearchContainer;
