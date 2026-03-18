<template>
  <div class="max-w-3xl mx-auto px-6 py-10">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Edit Post</h1>
    </div>

    <LoadingSpinner v-if="loadingPost" />

    <AlertError :message="fetchError" />

    <PostForm
      v-if="post"
      :initial-data="post"
      submit-label="Save changes"
      :loading="saving"
      :error="saveError"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { postsApi, type Post } from '../api/posts';
import PostForm from '../components/PostForm.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import AlertError from '../components/AlertError.vue';

const route = useRoute();
const router = useRouter();

const postId = Number(route.params.id);
const post = ref<Post | null>(null);
const loadingPost = ref(true);
const saving = ref(false);
const fetchError = ref('');
const saveError = ref('');

onMounted(async () => {
  try {
    post.value = await postsApi.getOne(postId);
  } catch {
    fetchError.value = 'Failed to load post';
  } finally {
    loadingPost.value = false;
  }
});

async function handleSubmit(data: { title: string; content: string; published: boolean }) {
  saving.value = true;
  saveError.value = '';
  try {
    await postsApi.update(postId, data);
    router.push(`/posts/${postId}`);
  } catch (e: any) {
    saveError.value = e?.message ?? 'Failed to save post';
  } finally {
    saving.value = false;
  }
}
</script>