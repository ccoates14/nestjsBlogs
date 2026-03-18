<template>
  <div class="max-w-3xl mx-auto px-6 py-10">
    <LoadingSpinner v-if="loading" />
    <AlertError :message="error" />

    <template v-if="post">
      <!-- Back link -->
      <RouterLink to="/" class="text-sm text-gray-500 hover:text-gray-800 mb-6 inline-block">
        ← Back to posts
      </RouterLink>

      <!-- Post header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ post.title }}</h1>
        <div class="flex items-center gap-3 text-sm text-gray-500">
          <span>By {{ post.author.name }}</span>
          <span class="text-gray-300">·</span>
          <span>{{ formatDate(post.createdAt) }}</span>
          <span
            v-if="isOwner"
            class="ml-auto flex gap-3"
          >
            <RouterLink
              :to="`/posts/${post.id}/edit`"
              class="text-black font-medium hover:underline"
            >
              Edit
            </RouterLink>
            <button
              @click="handleDelete"
              class="text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </span>
        </div>
      </div>

      <!-- Post content -->
      <div class="prose prose-gray max-w-none">
        <p class="text-gray-700 leading-relaxed whitespace-pre-wrap text-base">
          {{ post.content }}
        </p>
      </div>

      <hr class="my-10 border-gray-200" />

      <!-- Comments -->
      <CommentSection :post-id="post.id" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { postsApi, type Post } from '../api/posts';
import { useAuthStore } from '../stores/auth';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import AlertError from '../components/AlertError.vue';
import CommentSection from '../components/CommentSection.vue';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const post = ref<Post | null>(null);
const loading = ref(true);
const error = ref('');

const postId = Number(route.params.id);

const isOwner = computed(() =>
  auth.user?.id === post.value?.author?.id
);

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });
}

onMounted(async () => {
  try {
    post.value = await postsApi.getOne(postId);
  } catch {
    error.value = 'Post not found';
  } finally {
    loading.value = false;
  }
});

async function handleDelete() {
  if (!confirm('Are you sure you want to delete this post?')) return;
  await postsApi.delete(postId);
  router.push('/');
}
</script>
