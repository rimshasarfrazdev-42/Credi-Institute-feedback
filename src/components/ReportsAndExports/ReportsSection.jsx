import WelcomeBanner from '../DashBoard/WelcomeBanner';
import GenerateReportCard from './GenerateReportCard';
import ReportHistoryTable from './ReportHistoryTable';
export default function ReportsSection() {
  return (
    <>
      <WelcomeBanner
        heading="Reports & Exports"
        subHeading="Generate compliance reports and export provider data securely"
      />
      <div className="mt-6 space-y-6">
        <GenerateReportCard />
        <ReportHistoryTable />
      </div>
    </>
  );
}
