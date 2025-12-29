 import MainLayout from '../layouts/MainLayout';

import ReportsSection from '../components/ReportsAndExports/ReportsSection';

const ReportsAndExportsPage = () => {
  return (
    <>
      <div className="bg-white h-100">
        <MainLayout>
          {/* <ProviderProfile /> */}
          <ReportsSection />
        </MainLayout>
      </div>
    </>
  

  )
}

export default ReportsAndExportsPage