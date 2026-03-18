<template>
  <div class="mt-10">
    <h2 class="text-lg font-bold text-gray-900 mb-4">
      Comments ({{ comments.length }})
    </h2>

    <!-- Add comment form (logged in users only) -->
    <div v-if="auth.isLoggedIn" class="mb-6">
      <textarea
        v-model="newComment"
        placeholder="Write a comment..."
        rows="3"
        class="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
      />
      <div class="flex justify-end mt-2">
        <button
          @click="handleAddComment"
          :disabled="submitting || !newComment.trim()"
          class="bg-black text-white text-sm px-4 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ submitting ? 'Posting...' : 'Post comment' }}
        </button>
      </div>
    </div>
    <div v-else class="mb-6 text-sm text-gray-500">
      <RouterLink to="/login" class="text-black font-medium hover:underline">
        Sign in
      </RouterLink>
      to leave a comment.
    </div>

    <!-- Comment list -->
    <LoadingSpinner v-if="loading" />

    <div v-else class="flex flex-col gap-4">
      <div
        v-for="comment in comments"
        :key="comment.id"
        class="bg-white border border-gray-200 rounded-xl p-4"
      >
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-2">
            <span class="text-sm font-medium text-gray-800">
              {{ comment.author.name }}
            </span>
            <span class="text-xs text-gray-400">
              {{ formatDate(comment.createdAt) }}
            </span>
          </div>

          <!-- Edit/Delete for comment owner -->
          <div v-if="auth.user?.id === comment.author.id" class="flex gap-2">
            <button
              v-if="editingId !== comment.id"
              @click="startEdit(comment)"
              class="text-xs text-gray-400 hover:text-gray-700"
            >
              Edit
            </button>
            <button
              @click="handleDelete(comment.id)"
              class="text-xs text-red-400 hover:text-red-600"
            >
              Delete
            </button>
          </div>
        </div>

        <!-- Editing state -->
        <div v-if="editingId === comment.id">
          <textarea
            v-model="editContent"
            rows="2"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
          />
          <div class="flex gap-2 justify-end mt-2">
            <button
              @click="cancelEdit"
              class="text-xs text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
            <button
              @click="handleUpdate(comment.id)"
              class="text-xs bg-black text-white px-3 py-1 rounded-lg hover:bg-gray-800"
            >
              Save
            </button>
          </div>
        </div>

        <p v-else class="text-sm text-gray-700">{{ comment.content }}</p>
      </div>

      <div v-if="!loading && comments.length === 0" class="text-sm text-gray-400 text-center py-6">
        No comments yet. Start the conversation!
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { commentsApi, type Comment } from '../api/comments';
import { useAuthStore } from '../stores/auth';
import LoadingSpinner from './LoadingSpinner.vue';

const props = defineProps<{ postId: number }>();

const auth = useAuthStore();
const comments = ref<Comment[]>([]);
const loading = ref(true);
const newComment = ref('');
const submitting = ref(false);
const editingId = ref<number | null>(null);
const editContent = ref('');

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

onMounted(async () => {
  try {
    comments.value = await commentsApi.getByPost(props.postId);
  } finally {
    loading.value = false;
  }
});

async function handleAddComment() {
  if (!newComment.value.trim()) return;
  submitting.value = true;
  try {
    const comment = await commentsApi.create(newComment.value, props.postId);
    comments.value.push(comment);
    newComment.value = '';
  } finally {
    submitting.value = false;
  }
}

function startEdit(comment: Comment) {
  editingId.value = comment.id;
  editContent.value = comment.content;
}

function cancelEdit() {
  editingId.value = null;
  editContent.value = '';
}

async function handleUpdate(id: number) {
  const updated = await commentsApi.update(id, editContent.value);
  const index = comments.value.findIndex(c => c.id === id);
  if (index !== -1) comments.value[index] = updated;
  cancelEdit();
}

async function handleDelete(id: number) {
  await commentsApi.delete(id);
  comments.value = comments.value.filter(c => c.id !== id);
}
</script>