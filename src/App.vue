<template>
  <router-view></router-view>
</template>
<script setup lang="ts">
  
import { useRouter } from "vue-router";
const router = useRouter();
router.replace({ path: "/auth" });
</script>
