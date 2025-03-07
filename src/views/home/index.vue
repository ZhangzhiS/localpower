<script setup lang="ts">
import { useUserStore } from "@/store/modules/user";

const userStore = useUserStore();
</script>

<template>
  <h1 class="text-4xl font-semibold text-gray-800 dark:text-white">
    Hello, {{ userStore.user.email }}
  </h1>
  <h2 class="text-gray-400 text-md">
    Here&#x27;s what&#x27;s happening with your.
  </h2>
</template>
