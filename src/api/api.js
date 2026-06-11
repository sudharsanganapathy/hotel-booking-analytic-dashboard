import axios from "axios";

const BASE_URL = "https://mt-task.onrender.com";

// Metrics API
export const getMetrics = async (days = 30) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/metrics?days=${days}`
    );

    return response.data.data;
  } catch (error) {
    console.log("Metrics API Error:", error);
    throw error;
  }
};

// Bookings API
export const getBookings = async (
  days = 30,
  status = "confirmed"
) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/bookings`,
      {
        params: {
          days,
          status,
          order: "asc",
        },
      }
    );

    return response.data.data;
  } catch (error) {
    console.log("Bookings API Error:", error);
    throw error;
  }
};

// Trends API
export const getTrends = async (
  months = 6
) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/trends?months=${months}`
    );

    return response.data.data;
  } catch (error) {
    console.log("Trends API Error:", error);
    throw error;
  }
};