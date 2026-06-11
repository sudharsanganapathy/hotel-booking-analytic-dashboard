import { FaChartLine } from "react-icons/fa";

const MetricCard = ({ title, value }) => {
  return (
    <div
      className="
      bg-white
        rounded-2xl
        shadow-md
        border
        border-slate-100
        border-t-4
        border-t-blue-600
        p-6
        hover:-translate-y-2
        hover:shadow-2xl
        transition-all
        duration-300
        cursor-pointer"
    >
      <div className="flex justify-between items-center">

        <div>
          <p className="text-slate-500 text-sm font-medium">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-3">
            {value}
          </h2>
        </div>

        <FaChartLine
          size={28}
          className="text-blue-600"
        />

      </div>
    </div>
  );
};

export default MetricCard;