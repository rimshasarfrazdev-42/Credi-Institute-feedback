import ReadinessSummaryGrid from './ReadinessSummaryGrid';
import RecentVerifications from './RecentVerifications';
const Overview = () => {
  return (
    <>
    <div className='p-2'>
       <h1 className="mt-4 mb-4 text-base font-semibold md:text-xl">Readiness Summary</h1>
      <ReadinessSummaryGrid />
      <RecentVerifications />
    </div>
     
    </>
  );
};
export default Overview;
