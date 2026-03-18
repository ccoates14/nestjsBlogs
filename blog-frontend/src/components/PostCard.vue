<template>
  <RouterLink :to="`/posts/${post.id}`" class="block">
    <div class="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
      <div class="flex items-center gap-2 mb-3">
        <span class="text-xs font-medium text-gray-500">
          {{ post.author.name }}
        </span>
        <span class="text-gray-300">·</span>
        <span class="text-xs text-gray-400">
          {{ formatDate(post.createdAt) }}
        </span>
      </div>

      <h2 class="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
        {{ post.title }}
      </h2>

      <p class="text-sm text-gray-500 line-clamp-3">
        {{ post.content }}
      </p>

      <div class="mt-4 flex items-center justify-between">
        <span
          v-if="!post.published"
          class="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full"
        >
          Draft
        </span>
        <span v-else class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
          Published
        </span>

        <span class="text-xs text-gray-400 font-medium">Read more →</span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import type { Post } from '../api/posts';

defineProps<{ post: Post }>();

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
</script>