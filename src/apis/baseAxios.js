import axios from "axios";
export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    "Content-Type": process.env.REACT_APP_API_CONTENT_TYPE,
    Accept: process.env.REACT_APP_API_ACCEPT,
  },
});
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

