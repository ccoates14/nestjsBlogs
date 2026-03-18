import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authApi } from '../api/auth';
import router from '../router';

interface User {
  id: number;
  name: string;
  email: string;
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('access_token'));
  const user = ref<User | null>(null);

  const isLoggedIn = computed(() => !!token.value);

  function parseUserFromToken(t: string): User | null {
    try {
      const payload = JSON.parse(atob(t.split('.')[1] as any));
      return { id: payload.sub, email: payload.email, name: payload.name ?? '' };
    } catch {
      return null;
    }
  }

  // hydrate user from token on app load
  if (token.value) {
    user.value = parseUserFromToken(token.value);
  }

  async function register(email: string, name: string, password: string) {
    const res = await authApi.register(email, name, password);
    token.value = res.access_token;
    localStorage.setItem('access_token', res.access_token);
    user.value = parseUserFromToken(res.access_token);
    router.push('/');
  }

  async function login(email: string, password: string) {
    const res = await authApi.login(email, password);
    token.value = res.access_token;
    localStorage.setItem('access_token', res.access_token);
    user.value = parseUserFromToken(res.access_token);
    router.push('/');
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('access_token');
    router.push('/login');
  }

  return { token, user, isLoggedIn, login, register, logout };
});