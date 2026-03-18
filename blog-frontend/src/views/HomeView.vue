<template>
  <div class="max-w-4xl mx-auto px-6 py-10">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Latest Posts</h1>
      <p class="text-gray-500 mt-1">Thoughts, ideas and stories</p>
    </div>

    <LoadingSpinner v-if="loading" />

    <AlertError :message="error" />

    <div v-if="!loading && posts.length === 0" class="text-center py-16 text-gray-400">
      No posts yet. Be the first to write one!
    </div>

    <div v-else class="grid gap-4">
      <PostCard
        v-for="post in publishedPosts"
        :key="post.id"
        :post="post"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { postsApi, type Post } from '../api/posts';
import PostCard from '../components/PostCard.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import AlertError from '../components/AlertError.vue';

const posts = ref<Post[]>([]);
const loading = ref(true);
const error = ref('');

const publishedPosts = computed(() =>
  posts.value.filter(p => p.published)
);

onMounted(async () => {
  try {
    posts.value = await postsApi.getAll();
  } catch (e: any) {
    error.value = 'Failed to load posts';
  } finally {
    loading.value = false;
  }
});
</script>