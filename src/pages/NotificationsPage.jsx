 import MainLayout from '../layouts/MainLayout';

import ReportsSection from '../components/ReportsAndExports/ReportsSection';
import Notifications from '../components/Notifications/Notifications';
import { notificationsData } from '../constants/notificationsData.js/notifications';
import { useState } from 'react';

const NotificationsPage = () => {
    const [notificationItems, setNotificationItems] = useState(notificationsData);
  return (
    <>
      <div className="bg-white h-100">
        <MainLayout>
           <Notifications items={notificationItems} onItemsChange={setNotificationItems} />
        </MainLayout>
      </div>
    </>
  

  )
}

export default NotificationsPage