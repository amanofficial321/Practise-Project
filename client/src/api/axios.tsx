import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL, // backend URL
  withCredentials: true, // send cookies automatically
});

export default api;
