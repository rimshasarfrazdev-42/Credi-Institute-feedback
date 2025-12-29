import SearchForm from './SearchForm';
export default function SearchProvider({ filters, handleChange, handleSearch, handleClear }) {
  return (
    <div className="p-4 mx-auto ">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <img src="/Dashboard/providerSearch.svg" alt="Search" />
        <span className="text-subtext"> Search Provider</span>
      </h2>
      <SearchForm filters={filters} handleChange={handleChange} handleSearch={handleSearch} handleClear={handleClear} />
    </div>
  );
}
