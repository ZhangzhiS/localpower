<template>
  <router-view></router-view>
</template>
<script setup lang="ts">
  
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "./store/modules/user";
import { invoke } from "@tauri-apps/api/core";
const router = useRouter();

const userStore = useUserStore();

onMounted(() => {
  // 获取设备 code
  router.replace({ path: "/auth" });
  invoke("get_machine_id", {}).then((mid) => {
    console.log(mid);
  })
})

</script>
