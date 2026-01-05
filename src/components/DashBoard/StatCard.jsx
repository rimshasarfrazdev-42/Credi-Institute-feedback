const StatCard = ({ title, value, subtitle, icon }) => {
  return (
    <div className="relative p-4 transition bg-white border border-gray-100 shadow-sm lg:p-6 rounded-2xl hover:shadow-md">
      <div className={`absolute top-2 right-2 p-2.5 rounded-lg`}>
        <img src={icon} alt="icon" />
      </div>
      <div>
        <h4 className="text-sm font-medium text-secondary">{title}</h4>
        <p className="mt-3 text-3xl font-semibold text-black">{value}</p>
        <p className="mt-1 text-sm text-tertiary">{subtitle}</p>
      </div>
    </div>
  );
};
export default StatCard;
