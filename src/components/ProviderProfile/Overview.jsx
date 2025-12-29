import ReadinessSummaryGrid from './ReadinessSummaryGrid';
import RecentVerifications from './RecentVerifications';
const Overview = () => {
  return (
    <>
      <h1 className="pt-4 font-semibold text-lg text-secondary">Readiness Summary</h1>
      <ReadinessSummaryGrid />
      <RecentVerifications />
    </>
  );
};
export default Overview;
