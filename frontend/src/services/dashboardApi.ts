import axios from "axios";
const BASE_URL = "http://localhost:8080/api/dashboard";
const EXTENSION_ID = "12dd905f-90c2-4c37-8a72-391b40ce1839";
export const getSummary = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/summary/${EXTENSION_ID}`);
    console.log("Summary response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching summary:", error);
    throw error;
  }
};
export const getplatformDistribution = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/platform/${EXTENSION_ID}`);
    console.log("Platform distribution response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching platform distribution:", error);
    throw error;
  }
};
export const getWeeklyStats = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/weekstats/${EXTENSION_ID}`);
    console.log("Weekly stats response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching weekly stats:", error);
    throw error;
  }
};
export const getTopToxicComments = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/toptoxic/${EXTENSION_ID}`);
    console.log("Top toxic comments response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching top toxic comments:", error);
    throw error;
  }
};
