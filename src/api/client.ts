import axios from "axios";

import { AUTH_SERVICE_URL } from "../utils/constants";

const apiClient = axios.create({
  baseURL: AUTH_SERVICE_URL,
  timeout: 8000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("shopflow_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
