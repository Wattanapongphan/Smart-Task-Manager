import { createRouter, createWebHistory } from "vue-router";
import Login from "../pages/Login.vue";
import Register from "../pages/Register.vue";
import Dashboard from "../pages/Dashboard.vue";
import { useAuthStore } from "../stores/auth";

const routes = [
  {
    path: "/login",
    component: Login,
    meta: { hideNavbar: true },
  },
  {
    path: "/register",
    component: Register,
    meta: { hideNavbar: true },
  },
  {
    path: "/",
    component: Dashboard,
    meta: { requiresAuth: true },
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();

  const isValid = auth.isTokenValid();

  // ❌ token หมดอายุ → logout อัตโนมัติ
  if (!isValid && auth.token) {
    auth.logout();
  }

  if (to.meta.requiresAuth && !isValid) {
    return next("/login");
  }

  if (to.path === "/login" && isValid) {
    return next("/");
  }

  next();
});
