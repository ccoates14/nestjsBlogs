<template>
  <div
    v-if="message"
    class="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg"
  >
    {{ message }}
  </div>
</template>

<script setup lang="ts">
defineProps<{ message?: string }>();
</script>