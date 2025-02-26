<template>
  <Modal v-model:show="showModal" title="新建浏览器环境">
    <form>
      <div class="space-y-12 sm:space-y-16">
        <div>
          <h2 class="text-base font-semibold text-gray-900 leading-7">
            指纹信息
          </h2>
          <p class="mt-1.5 max-w-2xl text-sm/6 text-red-600">
            初始为随机生成，若无必要，不建议修改。
          </p>

          <div
            class="mt-10 space-y-8 border-b border-gray-900/10 pb-12 sm:border-t sm:divide-y sm:divide-gray-900/10 sm:space-y-0 sm:pb-0">
            <!-- Username 字段 -->
            <div class="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
              <label for="username" class="block text-sm font-medium text-gray-900 sm:pt-1.5">
                Username
              </label>
              <div class="mt-2 sm:col-span-2 sm:mt-0">
                <div
                  class="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-indigo-600 sm:max-w-md">
                  <span class="flex select-none items-center pl-3 text-gray-500 sm:text-sm">
                    workcation.com/
                  </span>
                  <input type="text" name="username" id="username" autocomplete="username"
                    class="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-transparent sm:text-sm sm:leading-6"
                    placeholder="janesmith" />
                </div>
              </div>
            </div>

            <!-- About 字段 -->
            <div class="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
              <label for="about" class="block text-sm font-medium text-gray-900 sm:pt-1.5">
                About
              </label>
              <div class="mt-2 sm:col-span-2 sm:mt-0">
                <div
                  class="relative group rounded-lg w-64 bg-gray-50 overflow-hidden before:absolute before:w-12 before:h-12 before:content[''] before:right-0 before:bg-violet-500 before:rounded-full before:blur-lg before:[box-shadow:-60px_20px_10px_10px_#F9B0B9]">
                  <svg y="0" xmlns="http://www.w3.org/2000/svg" x="0" width="100" viewBox="0 0 100 100"
                    preserveAspectRatio="xMidYMid meet" height="100"
                    class="w-8 h-8 absolute right-0 -rotate-45 stroke-pink-300 top-1.5 group-hover:rotate-0 duration-300">
                    <path stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"
                      d="M60.7,53.6,50,64.3m0,0L39.3,53.6M50,64.3V35.7m0,46.4A32.1,32.1,0,1,1,82.1,50,32.1,32.1,0,0,1,50,82.1Z"
                      class="svg-stroke-primary"></path>
                  </svg>
                  <select
                    class="appearance-none hover:placeholder-shown:bg-emerald-500 relative text-pink-400 bg-transparent ring-0 outline-none border border-neutral-500 text-neutral-900 placeholder-violet-700 text-sm font-bold rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-full p-2.5">
                    <option>HTML</option>
                    <option>React</option>
                    <option>Vue</option>
                    <option>Angular</option>
                    <option>Svelte</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>

    <template #footer>
      <button @click="showModal = false" class="px-4 py-2 text-gray-600 hover:text-gray-800">
        取消
      </button>
      <button @click="handleConfirm" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        确认
      </button>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { defineComponent } from "vue";
import Modal from "@/components/Modal/index.vue";

const showModal = defineModel({ default: () => false, type: Boolean });

const handleConfirm = () => {
  alert("确认操作");
  showModal.value = false;
};

defineComponent({
  name: "FpEditModal",
});
</script>
