const getStatusColor = (status) => {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-700";

    case "pending":
      return "bg-yellow-100 text-yellow-700";

    case "cancelled":
      return "bg-red-100 text-red-700";

    default:
      return "";
  }
};

const BookingTable = ({ bookings }) => {

  if (bookings.length === 0) {
    return (
      <div className="bg-white p-10 rounded-2xl shadow-md text-center">

        <h2 className="text-xl font-semibold text-slate-700">
          No Bookings Found
        </h2>

        <p className="text-slate-500 mt-2">
          Try changing filters or search criteria
        </p>
      </div>
    );
  }

  return (
    <div className="
    bg-white
      rounded-2xl
      shadow-lg
      overflow-hidden
      border
      border-slate-100"
    >

      <div className="px-6 py-4 border-b">
        <h2 className="text-xl text-center font-semibold text-slate-800">
          Recent Bookings
        </h2>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-linear-to-r from-slate-800 to-slate-700 text-white">

              <th className="p-4 text-left">
                Booking ID
              </th>

              <th className="p-4 text-left">
                Guest
              </th>

              <th className="p-4 text-left">
                Hotel
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Amount
              </th>

            </tr>

          </thead>

      <tbody>
          {bookings.map((booking, index) => (
            <tr
              key={booking.id}
              className={`
              border-b
              transition-all
              duration-200
              hover:bg-blue-50
              hover:scale-[1.01]
              cursor-pointer
              ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-slate-50"
              }
              `}
            >
              <td className="p-4">
                <span
                  className="
                  bg-blue-100
                  text-blue-700
                  px-3
                  py-1
                  rounded-full
                  text-sm
                  font-semibold
                  "
                >
                  #{booking.id}
                </span>
              </td>

              <td className="p-4 font-medium text-slate-700">
                {booking.guestName}
              </td>

              <td className="p-4 text-slate-600">
                {booking.hotelName}
              </td>

              <td className="p-4">
                <span
                  className={`
                  px-3
                  py-1
                  rounded-full
                  text-sm
                  font-medium
                  capitalize
                  ${getStatusColor(
                    booking.status
                  )}
                  `}
                >
                  {booking.status}
                </span>
              </td>

              <td className="p-4 font-bold text-slate-800">
                {new Intl.NumberFormat(
                  "en-IN",
                  {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0,
                  }
                ).format(booking.amount)}
              </td>
            </tr>
          ))}
      </tbody>

        </table>

      </div>

    </div>
  );
};

export default BookingTable;