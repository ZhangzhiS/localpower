<script setup lang="ts">
import { defineComponent } from "vue";

defineComponent({
  name: "AppMain",
});
</script>

<template>
  <div class="h-screen px-4 pb-24 overflow-auto md:px-6">
    <router-view></router-view>
  </div>
</template>
