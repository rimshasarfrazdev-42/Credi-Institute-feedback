import MainLayout from '../layouts/MainLayout';
import WelcomeBanner from '../components/DashBoard/WelcomeBanner';
import StatsGrid from '../components/DashBoard/StatsGrid';
import { ActivitiesCard } from '../components/DashBoard/ActivitesCard';
import ReadinessInsights from '../components/DashBoard/ReadinessInsights';
import QuickActions from '../components/DashBoard/QuickActions';
import SessionTimeoutModal from '../components/Modals/Dashboard/sessionTimeoutModal';
export const Dashboard = () => {
  return (
    <>
      <MainLayout>
        <WelcomeBanner heading="Dashboard" subHeading="Overview of provider credentials and verification status" />
        <StatsGrid />
        <div className="grid w-full grid-cols-1 gap-6 mx-auto lg:grid-cols-2">
          <ReadinessInsights />
          <ActivitiesCard />
        </div>
        <QuickActions />
        <div className="flex items-center justify-center gap-2 px-6 pt-5 mt-4 border-t">
          <img src="/Dashboard/colourCode.svg" alt="Armour Icon" />
          <p className="text-[12px] lg:text-[14px] text-tertiary whitespace-nowrap">
            All displayed data is institution-specific and PHI-free. HIPAA & SOC 2 compliant.
          </p>
        </div>
        {/* <SessionTimeoutModal /> */}
      </MainLayout>
    </>
  );
};
