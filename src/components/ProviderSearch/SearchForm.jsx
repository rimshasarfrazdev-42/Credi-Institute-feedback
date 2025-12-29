import CustomDropdown from "../Notifications/CustomDropdown";

export default function SearchForm({ filters, handleChange, handleSearch, handleClear }) {
  const STATE_OPTIONS = [
  { label: 'California', value: 'CA' },
  { label: 'Texas', value: 'TX' },
  { label: 'New York', value: 'NY' },
];
  return (
    <div className="bg-white py-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-md font-medium text-subtext">First Name</label>
          <input
            type="text"
            name="firstName"
            value={filters.firstName}
            onChange={handleChange}
            placeholder="Enter First Name"
            className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-md font-medium text-subtext">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={filters.lastName}
            onChange={handleChange}
            placeholder="Enter Last Name"
            className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-md font-medium text-subtext">Last 4 digits (NPI or Phone)</label>
          <input
            type="text"
            name="last4"
            value={filters.last4}
            onChange={handleChange}
            placeholder="1234"
            className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
       <div>
          <label className="text-md font-medium text-subtext">State</label>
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
      <div className="flex justify-start mt-4 gap-3">
        <button onClick={handleClear} className="px-6 py-2 rounded border-black border text-tertiary bg-white">
          Clear
        </button>
        <button onClick={handleSearch} className="px-6 py-2 rounded bg-primary text-white">
          Search
        </button>
      </div>
    </div>
  );
}
