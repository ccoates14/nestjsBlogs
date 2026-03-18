<template>
  <nav class="bg-white border-b border-gray-200 px-6 py-4">
    <div class="max-w-4xl mx-auto flex items-center justify-between">
      <RouterLink to="/" class="text-xl font-bold text-gray-900">
        Blog
      </RouterLink>

      <div class="flex items-center gap-4">
        <template v-if="auth.isLoggedIn">
          <RouterLink to="/dashboard" class="text-sm text-gray-600 hover:text-gray-900">
            My Posts
          </RouterLink>
          <RouterLink
            to="/posts/new"
            class="text-sm bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            New Post
          </RouterLink>
          <button
            @click="auth.logout"
            class="text-sm text-gray-500 hover:text-gray-900"
          >
            Logout
          </button>
        </template>
        <template v-else>
          <RouterLink to="/login" class="text-sm text-gray-600 hover:text-gray-900">
            Login
          </RouterLink>
          <RouterLink
            to="/register"
            class="text-sm bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            Sign Up
          </RouterLink>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
const auth = useAuthStore();
</script>