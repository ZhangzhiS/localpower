<script setup lang="ts">
import { defineComponent } from "vue";

interface SideBarItemProps {
  path: string;
  icon: string;
  title: string;
  active: boolean;
}

defineComponent({
  name: "MenuItem",
});

const props = defineProps({
  item: {
    type: Object as () => SideBarItemProps,
    required: true,
  },
});
</script>

<template>
  <a
    :class="[
      'flex items-center justify-start w-full p-2 pl-8 my-2 transition-colors duration-200 border-l-4',
      props.item.active
        ? 'border-purple-500 dark:text-white text-gray-800'
        : 'border-transparent hover:text-gray-800 text-gray-400',
    ]"
    :href="props.item.path"
  >
    <span class="text-left">
      <component :is="item.icon" />
    </span>
    <span class="mx-4 text-base font-medium"> {{ props.item.title }} </span>
  </a>
</template>
