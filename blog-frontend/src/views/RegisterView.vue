<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-md">
      <h1 class="text-2xl font-bold text-gray-900 mb-1">Create an account</h1>
      <p class="text-sm text-gray-500 mb-6">Start writing today</p>

      <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
        <AlertError :message="error" />

        <FormInput
          id="name"
          label="Name"
          placeholder="John Doe"
          v-model="name"
          :error="errors.name"
        />

        <FormInput
          id="email"
          label="Email"
          type="email"
          placeholder="john@example.com"
          v-model="email"
          :error="errors.email"
        />

        <FormInput
          id="password"
          label="Password"
          type="password"
          placeholder="Min 8 characters"
          v-model="password"
          :error="errors.password"
        />

        <button
          type="submit"
          :disabled="loading"
          class="bg-black text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        >
          {{ loading ? 'Creating account...' : 'Create account' }}
        </button>
      </form>

      <p class="text-sm text-center text-gray-500 mt-6">
        Already have an account?
        <RouterLink to="/login" class="text-black font-medium hover:underline">
          Sign in
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useAuthStore } from '../stores/auth';
import FormInput from '../components/FormInput.vue';
import AlertError from '../components/AlertError.vue';

const auth = useAuthStore();

const name = ref('');
const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');
const errors = reactive({ name: '', email: '', password: '' });

function validate(): boolean {
  errors.name = name.value.length < 2 ? 'Name must be at least 2 characters' : '';
  errors.email = !email.value.includes('@') ? 'Enter a valid email' : '';
  errors.password = password.value.length < 8 ? 'Password must be at least 8 characters' : '';
  return !errors.name && !errors.email && !errors.password;
}

async function handleSubmit() {
  if (!validate()) return;
  error.value = '';
  loading.value = true;
  try {
    await auth.register(email.value, name.value, password.value);
  } catch (e: any) {
    error.value = e?.message ?? 'Something went wrong';
  } finally {
    loading.value = false;
  }
}
</script>