import { login, register } from "../api/authApi";
import useAuthStore from "../store/authStore";

export function useAuth() {
  const { setAuth, clearAuth } = useAuthStore();

  async function performLogin(email: string, password: string) {
    const data = await login(email, password);
    setAuth(Number(data?.user_id ?? 1), data?.access_token ?? "demo-token");
    return data;
  }

  async function performRegister(email: string, password: string, fullName?: string) {
    return register(email, password, fullName);
  }

  return {
    performLogin,
    performRegister,
    logout: clearAuth,
  };
}
