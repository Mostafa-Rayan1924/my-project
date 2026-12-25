import axios from "axios";

// 1. Create the custom instance
export const api = axios.create({
  baseURL: "https://react-query-practice-api.vercel.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});
