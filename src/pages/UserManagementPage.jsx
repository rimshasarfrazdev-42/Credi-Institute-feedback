 import MainLayout from '../layouts/MainLayout';

import ReportsSection from '../components/ReportsAndExports/ReportsSection';
import InstitutionUserManagement from '../components/UserManagement/InstitutionUserManagement';
import { RecentUserActivity } from '../components/UserManagement/RecentUserActivity';

const UserManagementPage = () => {
  return (
    <>
      <div className="bg-white h-100">
        <MainLayout>
          {/* <ProviderProfile /> */}
         <InstitutionUserManagement />
         <RecentUserActivity />
        </MainLayout>
      </div>
    </>
  

  )
}

export default UserManagementPage