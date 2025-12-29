const ReadinessSummaryCard = ({ title, value, icon }) => {
  return (
    <div className="relative bg-white  p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition">
      <div className={`absolute top-2 right-2 p-2 rounded-lg`}>
        <img src={icon} alt="icon" />
      </div>
      <div>
        <h4 className="text-sm font-medium text-secondary">{title}</h4>
        <p className="text-2xl font-semibold text-black mt-3">{value}</p>
      </div>
    </div>
  );
};
export default ReadinessSummaryCard;
