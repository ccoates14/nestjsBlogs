<template>
  <div class="max-w-3xl mx-auto px-6 py-10">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">New Post</h1>
      <p class="text-gray-500 mt-1">Write something worth reading</p>
    </div>

    <PostForm
      submit-label="Publish"
      :loading="loading"
      :error="error"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { postsApi } from '../api/posts';
import PostForm from '../components/PostForm.vue';

const router = useRouter();
const loading = ref(false);
const error = ref('');

async function handleSubmit(data: { title: string; content: string; published: boolean }) {
  loading.value = true;
  error.value = '';
  try {
    const post = await postsApi.create(data);
    router.push(`/posts/${post.id}`);
  } catch (e: any) {
    error.value = e?.message ?? 'Failed to create post';
  } finally {
    loading.value = false;
  }
}
</script>