import { useEffect, useMemo, useState } from 'react';
import WelcomeBanner from '../DashBoard/WelcomeBanner';
import NotificationHeader from './NotificationHeader';
import NotificationFilters from './NotificationFilters';
import NotificationList from './NotificationList';

export default function Notifications({ items = [], onItemsChange }) {
  const [notifications, setNotifications] = useState(items);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('Oldest');
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => setNotifications(items), [items]);

  const processed = useMemo(() => {
    let list = [...notifications];

    if (search)
      list = list.filter(n =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.message.toLowerCase().includes(search.toLowerCase())
      );

    if (filterCategory === 'unread') list = list.filter(n => n.status !== 'read');
    if (filterCategory === 'verified') list = list.filter(n => n.type === 'success');
    if (filterCategory === 'expiring') list = list.filter(n => n.type === 'warning');
    if (filterCategory === 'revoked') list = list.filter(n => n.type === 'error');

    return list.sort((a, b) =>
      sortOrder === 'Oldest'
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt)
    );
  }, [notifications, search, filterCategory, sortOrder]);

  return (
    <>
      <WelcomeBanner
        heading="Notifications"
        subHeading="Stay updated on provider credentials and access requests"
      />

      <div className="p-6 mt-6 border shadow-sm rounded-xl">
        <NotificationHeader
          onMarkAll={() => setNotifications(n => n.map(i => ({ ...i, status: 'read' })))}
          onClearAll={() => setNotifications([])}
        />

        <NotificationFilters
          search={search}
          setSearch={setSearch}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />

        <div className="flex flex-col gap-3 mt-5">
          <NotificationList
            notifications={processed}
            selectedIds={selectedIds}
            onToggle={(id) =>
              setSelectedIds((p) => (p.includes(id) ? p.filter(x => x !== id) : [...p, id]))
            }
            onClick={(id) =>
              setNotifications(n =>
                n.map(i => (i.id === id ? { ...i, status: 'read' } : i))
              )
            }
          />
        </div>
      </div>
    </>
  );
}
