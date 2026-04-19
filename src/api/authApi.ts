import axios from "axios";

import { AUTH_SERVICE_URL } from "../utils/constants";
import apiClient from "./client";

export async function login(email: string, password: string) {
  const response = await apiClient.post("/auth/login", { email, password });
  return response.data;
}

export async function register(email: string, password: string, full_name?: string) {
  const response = await axios.post(`${AUTH_SERVICE_URL}/auth/register`, { email, password, full_name });
  return response.data;
}

export async function refreshToken() {
  const response = await apiClient.post("/auth/refresh");
  return response.data;
}
