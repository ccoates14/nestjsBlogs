import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = createRouter({
  history: createWebHistory(),
 routes: [
  { path: '/', component: () => import('../views/HomeView.vue') },
  { path: '/login', component: () => import('../views/LoginView.vue') },
  { path: '/register', component: () => import('../views/RegisterView.vue') },
  {
    path: '/posts/new',         // ← must be before /posts/:id
    component: () => import('../views/CreatePostView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/posts/:id/edit',
    component: () => import('../views/EditPostView.vue'),
    meta: { requiresAuth: true },
  },
  { path: '/posts/:id', component: () => import('../views/PostView.vue') },
  {
    path: '/dashboard',
    component: () => import('../views/DashboardView.vue'),
    meta: { requiresAuth: true },
  },
],
});

// navigation guard — redirect to login if route requires auth
router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return '/login';
  }
});

export default router;