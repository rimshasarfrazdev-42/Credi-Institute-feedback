const ReadinessSummaryCard = ({ title, value, icon }) => {
  return (
    <div className="relative p-4 transition bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-md">
      <div className={`absolute top-2 right-2 p-2 rounded-lg`}>
        <img src={icon} alt="icon" />
      </div>
      <div>
        <h4 className="text-sm font-medium text-secondary">{title}</h4>
        <p className="mt-3 text-2xl font-semibold text-black">{value}</p>
      </div>
    </div>
  );
};
export default ReadinessSummaryCard;
