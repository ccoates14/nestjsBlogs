<template>
  <div class="max-w-4xl mx-auto px-6 py-10">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">My Posts</h1>
        <p class="text-gray-500 mt-1">Manage your writing</p>
      </div>
      <RouterLink
        to="/posts/new"
        class="bg-black text-white text-sm px-5 py-2 rounded-lg hover:bg-gray-800"
      >
        + New Post
      </RouterLink>
    </div>

    <LoadingSpinner v-if="loading" />
    <AlertError :message="error" />

    <div v-if="!loading && posts.length === 0" class="text-center py-20">
      <p class="text-gray-400 text-lg mb-4">You haven't written anything yet</p>
      <RouterLink
        to="/posts/new"
        class="text-sm text-black font-medium hover:underline"
      >
        Write your first post →
      </RouterLink>
    </div>

    <div v-else class="flex flex-col gap-3">
      <div
        v-for="post in posts"
        :key="post.id"
        class="bg-white border border-gray-200 rounded-2xl p-5 flex items-center justify-between gap-4"
      >
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <span
              :class="post.published
                ? 'bg-green-100 text-green-700'
                : 'bg-yellow-100 text-yellow-700'"
              class="text-xs font-medium px-2 py-0.5 rounded-full"
            >
              {{ post.published ? 'Published' : 'Draft' }}
            </span>
            <span class="text-xs text-gray-400">
              {{ formatDate(post.updatedAt) }}
            </span>
          </div>
          <h2 class="font-semibold text-gray-900 truncate">{{ post.title }}</h2>
          <p class="text-sm text-gray-500 truncate mt-0.5">{{ post.content }}</p>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <RouterLink
            :to="`/posts/${post.id}`"
            class="text-xs text-gray-500 hover:text-gray-900 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300"
          >
            View
          </RouterLink>
          <RouterLink
            :to="`/posts/${post.id}/edit`"
            class="text-xs text-gray-700 hover:text-gray-900 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300"
          >
            Edit
          </RouterLink>
          <button
            @click="handleDelete(post.id)"
            class="text-xs text-red-500 hover:text-red-700 px-3 py-1.5 rounded-lg border border-red-100 hover:border-red-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { postsApi, type Post } from '../api/posts';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import AlertError from '../components/AlertError.vue';

const posts = ref<Post[]>([]);
const loading = ref(true);
const error = ref('');

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

onMounted(async () => {
  try {
    posts.value = await postsApi.getMine();
  } catch {
    error.value = 'Failed to load your posts';
  } finally {
    loading.value = false;
  }
});

async function handleDelete(id: number) {
  if (!confirm('Delete this post?')) return;
  try {
    await postsApi.delete(id);
    posts.value = posts.value.filter(p => p.id !== id);
  } catch {
    error.value = 'Failed to delete post';
  }
}
</script>