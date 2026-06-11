import { useEffect, useState } from "react";

import MetricCard from "../components/MetricCard";
import BookingFilters from "../components/BookingFilters";
import BookingTable from "../components/BookingTable";
import RevenueChart from "../components/RevenueChart";

import {
  getMetrics,
  getBookings,
  getTrends,
} from "../api/api";

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [days, setDays] = useState(30);
  const [status, setStatus] = useState("confirmed");
  const [loading, setLoading] = useState(true);
  const [trends, setTrends] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchData();
  }, [days, status]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const metricsData = await getMetrics(days);

      const bookingsData = await getBookings(
        days,
        status
      );

      const trendsData = await getTrends();

      setMetrics(metricsData);
      setBookings(bookingsData);
      setTrends(trendsData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter(
    (booking) =>
      booking.guestName
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const formatRevenue = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div
          className="
          w-12
          h-12
          border-4
          border-blue-500
          border-t-transparent
          rounded-full
          animate-spin
          "
        ></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">

        {/* Header */}

        <div className="text-center mb-12">
          <h1
            className="
            text-4xl
            md:text-5xl
            font-bold
            text-slate-900
            tracking-tight
            "
          >
            Hotel Analytics Dashboard
          </h1>

          <p className="text-slate-500 mt-3 text-lg">
            Track bookings, revenue and occupancy insights
          </p>
        </div>

        {/* Search */}

        <div className="flex justify-center mb-10">
          <input
            type="text"
            placeholder="Search Guest Name..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
            w-full
            md:w-150
            px-5
            py-4
            bg-white
            rounded-2xl
            shadow-md
            border
            border-slate-200
            transition-all
            duration-300
            hover:shadow-xl
            hover:border-blue-300
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
            "
          />
        </div>

        {/* Metric Cards */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-6
          "
        >
          <MetricCard
            title="Total Bookings"
            value={metrics?.totalBookings}
          />

          <MetricCard
            title="Revenue"
            value={formatRevenue(
              metrics?.totalRevenue
            )}
          />

          <MetricCard
            title="Occupancy"
            value={`${metrics?.occupancyRate}%`}
          />

          <MetricCard
            title="Conversion"
            value={`${metrics?.conversionRate}%`}
          />
        </div>

        {/* Revenue Chart */}

        <div className="mt-10">
          <RevenueChart data={trends} />
        </div>

        {/* Filters */}
        <div className="text-center mt-10 mb-4">

          <h2 className="text-2xl font-bold text-slate-800">
            Booking Filters
          </h2>

          <p className="text-slate-500 mt-1">
            Filter bookings by date range and status
          </p>

        </div>

        <div
          className="
          flex
          flex-wrap
          justify-center
          items-center
          gap-4
          mt-10
          mb-8
          "
        >
          <BookingFilters
            days={days}
            status={status}
            setDays={setDays}
            setStatus={setStatus}
          />
        </div>

        {/* Bookings Table */}

        <BookingTable
          bookings={filteredBookings}
        />
      </div>
    </div>
  );
};

export default Dashboard;