import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://ai-codereviewer-icna.onrender.com",
  withCredentials: true,
  timeout: 15000,
});

export default api;