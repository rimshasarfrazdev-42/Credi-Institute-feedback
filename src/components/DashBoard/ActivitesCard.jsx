import { activitiesData } from '../../constants/dashboardData/activities';
import { ActivitiesItem } from './ActivitiesItem';
import { useNavigate } from 'react-router-dom';
export const ActivitiesCard = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate('/notifications');
  };
  return (
    <div className="flex flex-col w-full h-full p-4 mt-4 bg-white border shadow-sm lg:p-6 rounded-xl hover:shadow-md border-tertiary/10">
      <h2 className="text-xl font-semibold text-secondary">Recent Activities</h2>
      <p className="mb-3 text-sm text-tertiary">Latest credentialing events and updates</p>
      <div className="flex-grow space-y-2">
        {activitiesData.map((item) => (
          <ActivitiesItem key={item.id} {...item} />
        ))}
      </div>
      <button
        onClick={handleClick}
        className="w-full py-2 mt-2 font-medium text-white transition duration-200 rounded-md shadow-md bg-primary hover:bg-"
      >
        View All Activities
      </button>
    </div>
  );
};
