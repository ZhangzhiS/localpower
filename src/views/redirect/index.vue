<template>
  <div class="flex flex-col items-center justify-center h-screen w-full">
    <div class="flex justify-center flex-col text-center">
      <Loading class="mt-10"></Loading>
    </div>
    <div class="flex justify-center flex-col text-center">
      <p class="tips mt-10 text-center">
        {{ loading_text }}<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import Loading from "@/components/Loading/index.vue";
import { onMounted, ref } from "vue";

const loading_text = ref<string>("初始化中");
import { useUserStore } from "@/store/modules/user";

const userStore = useUserStore();

const route = useRoute();
const router = useRouter();

const { params, query } = route;
const { path } = params;

onMounted(async () => {
  if (path === "home") {
    console.log("Home page", loading_text.value);
    loading_text.value = "获取设备信息"
    console.log("Home page", loading_text.value);
    // 获取设备信息
    const res = await userStore.getDeviceInfo();
    if (res) {
      router.replace({ path: "/" + path, query });
    }
  }
});
</script>

<style scoped>
.tips {
  color: black;
  font-size: 18pt;
  font-weight: 600;
  margin-left: 10px;
}

.dot {
  margin-left: 3px;
  animation: blink 1.5s infinite;
}

.dot:nth-child(2) {
  animation-delay: 0.3s;
}

.dot:nth-child(3) {
  animation-delay: 0.6s;
}

@keyframes blink {

  0%,
  100% {
    opacity: 0;
  }

  50% {
    opacity: 1;
  }
}
</style>
