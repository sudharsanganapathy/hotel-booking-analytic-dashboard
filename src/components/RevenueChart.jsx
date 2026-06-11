import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const RevenueChart = ({ data }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 mt-10">

   <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
            Revenue Trend
        </h2>

        <p className="text-slate-500 mt-1">
            Monthly revenue performance
        </p>
    </div>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;