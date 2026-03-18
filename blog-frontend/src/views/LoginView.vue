<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-md">
      <h1 class="text-2xl font-bold text-gray-900 mb-1">Welcome back</h1>
      <p class="text-sm text-gray-500 mb-6">Sign in to your account</p>

      <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
        <AlertError :message="error" />

        <FormInput
          id="email"
          label="Email"
          type="email"
          placeholder="john@example.com"
          v-model="email"
        />

        <FormInput
          id="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          v-model="password"
        />

        <button
          type="submit"
          :disabled="loading"
          class="bg-black text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        >
          {{ loading ? 'Signing in...' : 'Sign in' }}
        </button>
      </form>

      <p class="text-sm text-center text-gray-500 mt-6">
        Don't have an account?
        <RouterLink to="/register" class="text-black font-medium hover:underline">
          Sign up
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import FormInput from '../components/FormInput.vue';
import AlertError from '../components/AlertError.vue';

const auth = useAuthStore();

const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');

async function handleSubmit() {
  error.value = '';
  loading.value = true;
  try {
    await auth.login(email.value, password.value);
  } catch (e: any) {
    error.value = e?.message ?? 'Invalid credentials';
  } finally {
    loading.value = false;
  }
}
</script>