<template>
  <div class="container w-full px-4 mx-auto sm:px-8">
    <div class="py-8">
      <div class="flex flex-row justify-between w-full mb-5 sm:mb-0">
        <h1 class="text-2xl items-center">Browser</h1>
        <div class="text-end">
          <form
            class="flex flex-col justify-center w-3/4 max-w-sm space-y-3 md:flex-row md:w-full md:space-x-3 md:space-y-0"
          >
            <div class="relative">
              <input
                type="text"
                id='"form-subscribe-Filter'
                class="rounded-lg border-transparent flex-1 appearance-none border w-full py-2 px-4 bg-white text-gray-700 placeholder-gray-400 shadow-xs text-base focus:outline-hidden focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="name"
              />
            </div>
            <button
              class="shrink-0 px-4 py-2 text-base font-semibold text-white bg-purple-600 rounded-lg shadow-md hover:bg-purple-700 focus:outline-hidden focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-purple-200"
              @click="showModal = true"
              type="submit"
            >
              Filter
            </button>
            <button
              class="shrink-0 px-4 py-2 text-base font-semibold text-white bg-green-600 rounded-lg shadow-md hover:bg-purple-700 focus:outline-hidden focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-purple-200"
              @click="showModal = true"
              type="submit"
            >
              Add
            </button>
          </form>
        </div>
      </div>
      <Table
        class="mt-4"
        :columns="columns"
        :data="data"
        :actions="browerActions"
        :show-pagination="true"
      >
        <template #cell-status="{ value }">
          <Play :isPlaying="value"></Play>
        </template>
      </Table>
    </div>
  </div>

  <FpEditModal v-model="showModal"> </FpEditModal>
</template>

<script setup lang="ts">
import Table from "@/components/Table/index.vue";
import { columns } from "./dataSet";
import FpEditModal from "./components/FpEditModal.vue";
import { computed, ref } from "vue";
import Play from "@/components/Icons/Play.vue";
import Edit from "@/components/Icons/Edit.vue";
import Delete from "@/components/Icons/Delete.vue";

const showModal = ref(false);

// const playStates = ref<Record<number, boolean>>({});
const isPlaying = ref(false)

const togglePlay = (row: any) => {
  console.log("Toggle play for row:", row);
  isPlaying.value =!isPlaying.value;
};

const browerActions = computed(() => {
  return [
    // {
    //   label: "",
    //   onClick: togglePlay,
    //   color: "green",
    //   icon: {
    //     component: Play,
    //     props: (row: any) => ({
    //       isPlaying: isPlaying.value,
    //     }),
    //   },
    // },
    {
      label: "",
      onClick: editAction,
      color: "blue",
      icon: {
        component: Edit,
      },
    },
    {
      label: "",
      onClick: deleteAction,
      color: "red",
      icon: {
        component: Delete,
      },
    },
  ];
});

const data = [
  { id: 1, name: "John Doe", age: 30, status: true },
  { id: 2, name: "John Doe", age: 30, status: false },
];

const editAction = (row: any) => {
  console.log("Edit row:", row);
};

const deleteAction = (row: any) => {
  console.log("Edit row:", row);
};

const handleConfirm = () => {
  alert("确认操作");
  showModal.value = false;
};
</script>
