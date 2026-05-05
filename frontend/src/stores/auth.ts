import { defineStore } from "pinia";
import api from "../services/api";
import { jwtDecode } from "jwt-decode";

type DecodedToken = {
  userId: string;
  exp: number;
};

let logoutTimer: any;

function setAutoLogout(token: string, logout: () => void) {
  const decoded: any = jwtDecode(token);

  const now = Date.now() / 1000;
  const delay = (decoded.exp - now) * 1000;

  if (logoutTimer) clearTimeout(logoutTimer);

  logoutTimer = setTimeout(() => {
    logout();
  }, delay);
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token") || "",
  }),

  actions: {
    async register(name: string, email: string, password: string) {
      const res = await api.post("/auth/register", { name, email, password });
      return res.data;
    },

    async login(email: string, password: string) {
      const res = await api.post("/auth/login", { email, password });
      this.token = res.data.token;
      localStorage.setItem("token", this.token);

      setAutoLogout(this.token, this.logout);
    },

    logout() {
      this.token = "";
      localStorage.removeItem("token");
    },

    // 🔥 ตรวจ token หมดอายุ
    isTokenValid(): boolean {
      if (!this.token) return false;

      try {
        const decoded = jwtDecode<DecodedToken>(this.token);

        const now = Date.now() / 1000; // วินาที
        return decoded.exp > now;
      } catch (err) {
        return false;
      }
    },
  },
});
