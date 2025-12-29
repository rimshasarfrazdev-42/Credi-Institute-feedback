import { Readiness } from "../../constants/providerProfile/readinessData";
import ReadinessSummaryCard from "./RedinessSummaryCard";
const ReadinessSummaryGrid = () => {
  return (
    <div className="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-1 lg:grid-cols-3 ">
      {Readiness.map((item, i) => (
        <ReadinessSummaryCard key={i} {...item} />
      ))}
    </div>
  );
};
export default ReadinessSummaryGrid;
