import axios from "axios";
import "./App.css";

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = token;
  return req;
});

export default api;
