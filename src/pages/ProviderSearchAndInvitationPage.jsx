 import MainLayout from '../layouts/MainLayout';
import SearchProvider from '../components/ProviderSearch/SearchProvider';
import ProviderSearchContainer from '../components/ProviderSearch/ProviderSearchContainer';
import PendingRequests from '../components/ProviderSearch/PendingRequests';

const ProviderSearchAndInvitationPage = () => {
  return (
    <>
      <div className="bg-white h-100">
        <MainLayout>
          <ProviderSearchContainer
            activeSharesContent={<SearchProvider />}
            incomingRequestsContent={<PendingRequests />}
          />
        </MainLayout>
      </div>
    </>
  

  )
}

export default ProviderSearchAndInvitationPage