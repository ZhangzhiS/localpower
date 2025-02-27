<template>
  <teleport to="body">
    <transition name="modal">
      <!-- 遮罩层 -->
      <div v-if="show"
        class="fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-saturate-150 backdrop-blur-md bg-opacity-50 transition-opacity"
        @click.self="close">
        <!-- 弹窗主体 -->
        <div
          class="relative m-40 max-h-[calc(100vh-10rem)] w-full max-w-6xl transform overflow-y-auto rounded-lg bg-white p-6 shadow-xl transition-all">
          <!-- 关闭按钮 -->
          <button @click="close" class="absolute right-4 top-4 text-gray-400 hover:text-gray-500">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- 标题 -->
          <div v-if="title" class="mb-4 text-lg font-semibold text-gray-900">
            {{ title }}
          </div>

          <!-- 内容插槽 -->
          <div class="text-gray-600">
            <slot></slot>
          </div>

          <!-- 底部按钮插槽 -->
          <div v-if="$slots.footer" class="mt-6 flex justify-end space-x-3">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { watch } from "vue";
import { defineComponent } from "vue";

defineComponent({
  name: "Modal",
});

const props = defineProps({
  show: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["update:show"]);

const close = () => {
  emit("update:show", false);
};

// 监听 ESC 按键
const handleEscape = (e: KeyboardEvent) => {
  if (e.key === "Escape" && props.show) {
    close();
  }
};

// 添加/移除事件监听
watch(
  () => props.show,
  (val) => {
    if (val) {
      document.addEventListener("keydown", handleEscape);
    } else {
      document.removeEventListener("keydown", handleEscape);
    }
  },
);
</script>

<style scoped>
/* 进入动画 */
.modal-enter-active {
  transition: opacity 0.3s ease-out;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* 弹窗内容动画 */
.modal-enter-active .modal-content {
  transition: all 0.3s ease-out;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
</style>

