import CustomDropdown from "../Notifications/CustomDropdown";

export default function SearchForm({ filters, handleChange, handleSearch, handleClear }) {
  const STATE_OPTIONS = [
  { label: 'California', value: 'CA' },
  { label: 'Texas', value: 'TX' },
  { label: 'New York', value: 'NY' },
];
  return (
    <div className="py-3 bg-white">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="font-medium text-md text-subtext">First Name</label>
          <input
            type="text"
            name="firstName"
            value={filters.firstName}
            onChange={handleChange}
            placeholder="Enter First Name"
            className="w-full px-3 py-2 mt-1 text-sm border rounded-lg"
          />
        </div>
        <div>
          <label className="font-medium text-md text-subtext">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={filters.lastName}
            onChange={handleChange}
            placeholder="Enter Last Name"
            className="w-full px-3 py-2 mt-1 text-sm border rounded-lg"
          />
        </div>
        <div>
          <label className="font-medium text-md text-subtext">Last 4 digits (NPI or Phone)</label>
          <input
           name="last4"
  value={filters.last4}
  onChange={handleChange}
  inputMode="numeric"
  pattern="\d*"
  maxLength={4}
  placeholder="Last 4 digits"
            className="w-full px-3 py-2 mt-1 text-sm border rounded-lg"
          />
        </div>
       <div>
          <label className="font-medium text-md text-subtext">State</label>
          <CustomDropdown
            value={filters.state}
            placeholder="Select State"
            options={STATE_OPTIONS}
            onChange={(val) =>
              handleChange({
                target: { name: 'state', value: val },
              })
            }
          />
        </div>
      </div>
      <div className="flex justify-start gap-3 mt-4">
        <button onClick={handleClear} className="px-6 py-2 bg-white border rounded-lg border-secondary/50 text-tertiary">
          Clear
        </button>
        <button onClick={handleSearch} className="px-6 py-2 text-white rounded-lg bg-primary">
          Search
        </button>
      </div>
    </div>
  );
}
