<template>
  <form @submit.prevent="$emit('submit', formData)" class="flex flex-col gap-6">
    <AlertError :message="error" />

    <div class="flex flex-col gap-1">
      <label class="text-sm font-medium text-gray-700">Title</label>
      <input
        v-model="formData.title"
        type="text"
        placeholder="Give your post a title..."
        class="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
      />
      <p v-if="errors.title" class="text-xs text-red-500">{{ errors.title }}</p>
    </div>

    <div class="flex flex-col gap-1">
      <label class="text-sm font-medium text-gray-700">Content</label>
      <textarea
        v-model="formData.content"
        placeholder="Write your post content..."
        rows="14"
        class="border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
      />
      <p v-if="errors.content" class="text-xs text-red-500">{{ errors.content }}</p>
    </div>

    <div class="flex items-center gap-3">
      <label class="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          v-model="formData.published"
          class="sr-only peer"
        />
        <div class="w-10 h-6 bg-gray-200 rounded-full peer peer-checked:bg-black transition-colors" />
        <div class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
      </label>
      <span class="text-sm text-gray-700">
        {{ formData.published ? 'Published' : 'Draft' }}
      </span>
    </div>

    <div class="flex gap-3 justify-end">
      <RouterLink
        to="/"
        class="text-sm text-gray-500 hover:text-gray-800 px-4 py-2 rounded-lg border border-gray-200 hover:border-gray-300"
      >
        Cancel
      </RouterLink>
      <button
        type="submit"
        :disabled="loading"
        class="bg-black text-white text-sm px-6 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ loading ? 'Saving...' : submitLabel }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import AlertError from './AlertError.vue';

const props = defineProps<{
  initialData?: { title: string; content: string; published: boolean };
  submitLabel?: string;
  loading?: boolean;
  error?: string;
}>();

const emit = defineEmits<{
  submit: [data: { title: string; content: string; published: boolean }];
}>();

const formData = reactive({
  title: props.initialData?.title ?? '',
  content: props.initialData?.content ?? '',
  published: props.initialData?.published ?? false,
});

const errors = reactive({ title: '', content: '' });

// sync initialData when it loads (important for edit view)
watch(() => props.initialData, (val) => {
  if (val) {
    formData.title = val.title;
    formData.content = val.content;
    formData.published = val.published;
  }
});
</script>