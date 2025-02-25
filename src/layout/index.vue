<script setup lang="ts">
import { ref } from "vue";
import Header from "./components/Header/index.vue";
import AppMain from "./components/AppMain/index.vue";
import SideBar from "./components/SideBar/index.vue";

const isSidebarVisible = ref(false);

// 切换侧边栏显示状态的函数
const toggleSidebar = () => {
  isSidebarVisible.value = !isSidebarVisible.value;
};
</script>
<template>
  <main class="relative h-screen overflow-hidden bg-gray-100 dark:bg-gray-800">
    <div class="flex items-start justify-between">
      <div
        :class="{
          'relative h-screen shadow-lg w-60': true,
          'hidden lg:block': !isSidebarVisible,
          block: isSidebarVisible,
        }"
      >
        <div class="h-full bg-white dark:bg-gray-700">
          <div class="flex items-center justify-start pt-6 ml-4">
            <img class="h-10" src="@/assets/1.png" />
            <span
              class="text-gray-600 dark:text-gray-300  text-xl font-bold"
            >
              LocalPower
            </span>
          </div>
          <SideBar></SideBar>
        </div>
      </div>
      <div class="flex flex-col w-full md:space-y-4">
        <Header :toggleSidebar="toggleSidebar"></Header>
        <AppMain></AppMain>
      </div>
    </div>
  </main>
</template>
