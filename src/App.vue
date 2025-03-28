<template>
  <router-view></router-view>
</template>
<script setup lang="ts">
  
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { invoke } from "@tauri-apps/api/core";


const router = useRouter();
onMounted( async () => {
  // 获取设备 code
  const deviceCode = await invoke("get_machine_id")
  if (!deviceCode) {
    console.log("Failed to get device code");
    router.replace({ path: "/err" });
    return;
  }
  localStorage.setItem("deviceCode", deviceCode as string);
})

</script>
