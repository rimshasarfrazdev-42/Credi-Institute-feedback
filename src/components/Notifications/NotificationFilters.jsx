import { Search } from 'lucide-react';
import CustomDropdown from './CustomDropdown';
import { FILTER_OPTIONS } from './notificationUtils';

export default function NotificationFilters({
  search,
  setSearch,
  filterCategory,
  setFilterCategory,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="flex flex-col gap-3 p-4 mt-4 border rounded-lg sm:flex-row">
      <div className="relative flex-1">
        <Search className="absolute w-4 h-4 left-3 top-3 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notifications..."
          className="w-full rounded-lg border py-2.5 pl-9 text-sm"
        />
      </div>

      <CustomDropdown
        value={filterCategory === 'all' ? '' : FILTER_OPTIONS.find(o => o.value === filterCategory)?.label}
        placeholder="All Notifications"
        options={FILTER_OPTIONS}
        onChange={setFilterCategory}
        className="text-secondary sm:w-44"
      />

      <CustomDropdown
        value={sortOrder}
        placeholder="Newest"
        options={[
          { label: 'Newest', value: 'Newest' },
          { label: 'Oldest', value: 'Oldest' },
        ]}
        onChange={setSortOrder}
        className="sm:w-36"
      />
    </div>
  );
}
