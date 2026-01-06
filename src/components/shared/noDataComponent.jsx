const NoDataComponent = () => {
  return (
    <div className="flex w-full min-h-[220px] sm:min-h-[300px] flex-col items-center justify-center rounded-b-xl bg-white px-4 py-10 sm:p-12 text-center">
      <img
        src="/noDataicon.svg"
        alt="No data Icon"
        className="block w-20 h-20 mx-auto sm:w-24 sm:h-24"
      />

      <h3 className="mt-4 text-base font-semibold text-secondary sm:text-lg">
        No Data Yet
      </h3>

      <p className="max-w-xs mx-auto mt-1 text-sm text-tertiary sm:max-w-md">
        Your list is currently empty.
      </p>
    </div>
  );
};

export default NoDataComponent;
