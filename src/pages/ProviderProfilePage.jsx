 import MainLayout from '../layouts/MainLayout';
import SearchProvider from '../components/ProviderSearch/SearchProvider';
import ProviderSearchContainer from '../components/ProviderSearch/ProviderSearchContainer';
import PendingRequests from '../components/ProviderSearch/PendingRequests';
import ProviderProfile from '../components/ProviderProfile/ProviderProfile';
import ProviderProfileContainer from '../components/ProviderProfile/ProviderProfileContainer';
import StatsGrid from '../components/ProviderProfile/ReadinessSummaryGrid';

const ProviderProfilePage = () => {
  return (
    <>
      <div className="bg-white h-100">
        <MainLayout>
          {/* <ProviderProfile /> */}
          <ProviderProfileContainer
            activeSharesContent={<SearchProvider />}
            incomingRequestsContent={<PendingRequests />}
          />
        </MainLayout>
      </div>
    </>
  

  )
}

export default ProviderProfilePage