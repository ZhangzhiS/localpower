<script setup lang="ts">
import { defineComponent } from "vue";
import { computed } from "vue";
import { constantRoutes } from "@/router"; // 导入你的路由配置
import { useRoute } from "vue-router";
import UpgradePro from "@/components/Button/UpgradePro.vue";

import MenuItem from "./components/MenuItem.vue"; // 引入你的菜单项组件

const route = useRoute(); // 获取当前路由

const filterSidebarRoutes = (routes: any) => {
  const sidebarRoutes: any[] = [];

  routes.forEach((item: any) => {
    // 检查父级是否是 Layout
    if (item.component?.name === "Layout") {
      // 遍历子路由
      if (item.children) {
        item.children.forEach((child: any) => {
          // 检查 hidden 不为 true
          if (!child.meta?.hidden) {
            const menuItem = {
              active: route.path === child.path,
              path: "#" + child.path,
              name: child.name,
              title: child.name || child.meta?.title,
              icon: child.meta?.icon || "",
            };
            sidebarRoutes.push(menuItem);
          }
        });
      }
    }
  });

  return sidebarRoutes;
};

const menuItems = computed(() => filterSidebarRoutes(constantRoutes));

defineComponent({
  name: "SideBar",
});
</script>

<template>
  <nav class="mt-6">
    <div>
      <MenuItem v-for="item in menuItems" :item="item"> </MenuItem>
    </div>
    <div class="absolute bottom-0 my-6">

      <!-- 升级为 Pro -->
      <!-- <UpgradePro></UpgradePro> -->

      <!-- 关于 -->
      <button
        class="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors duration-200 flex items-center py-2 px-8"
        href="#"
      >
        <svg
          width="20"
          fill="currentColor"
          height="20"
          class="h-5 w-5"
          viewBox="0 0 1792 1792"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1088 1256v240q0 16-12 28t-28 12h-240q-16 0-28-12t-12-28v-240q0-16 12-28t28-12h240q16 0 28 12t12 28zm316-600q0 54-15.5 101t-35 76.5-55 59.5-57.5 43.5-61 35.5q-41 23-68.5 65t-27.5 67q0 17-12 32.5t-28 15.5h-240q-15 0-25.5-18.5t-10.5-37.5v-45q0-83 65-156.5t143-108.5q59-27 84-56t25-76q0-42-46.5-74t-107.5-32q-65 0-108 29-35 25-107 115-13 16-31 16-12 0-25-8l-164-125q-13-10-15.5-25t5.5-28q160-266 464-266 80 0 161 31t146 83 106 127.5 41 158.5z"
          ></path>
        </svg>
        <span class="mx-4 font-medium"> About </span>
      </button>
    </div>
  </nav>
</template>
