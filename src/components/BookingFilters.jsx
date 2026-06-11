const BookingFilters = ({
  days,
  status,
  setDays,
  setStatus,
}) => {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      shadow-md
      border
      border-slate-200
      px-6
      py-4
      flex
      flex-wrap
      justify-center
      items-center
      gap-6
      "
    >
      {/* Days Filter */}

      <div className="flex flex-col">
        <label
          className="
          text-sm
          font-medium
          text-slate-500
          mb-2
          "
        >
          Time Range
        </label>

        <select
          value={days}
          onChange={(e) =>
            setDays(Number(e.target.value))
          }
          className="
          bg-slate-50
          border
          border-slate-200
          rounded-xl
          px-5
          py-3
          min-w-45px
          shadow-sm
          transition-all
          duration-300
          hover:border-blue-400
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          "
        >
          <option value={7}>
            Last 7 Days
          </option>

          <option value={30}>
            Last 30 Days
          </option>

          <option value={90}>
            Last 90 Days
          </option>
        </select>
      </div>

      {/* Status Filter */}

      <div className="flex flex-col">
        <label
          className="
          text-sm
          font-medium
          text-slate-500
          mb-2
          "
        >
          Booking Status
        </label>

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
          className="
          bg-slate-50
          border
          border-slate-200
          rounded-xl
          px-5
          py-3
          min-w-45
          shadow-sm
          transition-all
          duration-300
          hover:border-blue-400
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          "
        >
          <option value="confirmed">
            Confirmed
          </option>

          <option value="pending">
            Pending
          </option>

          <option value="cancelled">
            Cancelled
          </option>
        </select>
      </div>
    </div>
  );
};

export default BookingFilters;