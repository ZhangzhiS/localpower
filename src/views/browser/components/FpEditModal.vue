<template>
  <Modal v-model:show="showModal" title="新建浏览器环境">
    <form>
      <div class="space-y-3 sm:space-y-3">
        <div>
          <h2 class="text-base font-semibold text-gray-900 leading-7">
            指纹信息
          </h2>
          <p class="mt-1.5 max-w-2xl text-sm/6 text-red-500">
            初始为随机生成，若无必要，不建议修改。
          </p>

          <div
            class="mt-3 px-10 space-y-3 border-b border-gray-900/10 pb-12 sm:border-t sm:divide-y sm:divide-gray-900/10 sm:space-y-1 sm:pb-0"
          >
            <div class="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-4">
              <label
                for="about"
                class="block text-sm font-medium text-gray-900 sm:pt-1.5"
              >
                GPU
              </label>
              <div class="mt-2 sm:col-span-2 sm:mt-0">
                <ComBox
                  :options="gpu_options"
                  placeholder="选择显卡"
                  :filterFn="customFilter"
                ></ComBox>
              </div>
            </div>

            <Input
              id="gl_rend"
              name="gl_rend"
              label="Renderer"
              type="text"
              placeholder=""
              v-model="fp.gl_rend"
            />

            <Input
              id="gl_rd"
              name="gl_rd"
              label="GPU Drive"
              type="text"
              placeholder=""
              v-model="fp.gl_rd"
            />

            <Input
              id="os_ver"
              name="os_ver"
              label="系统版本"
              type="text"
              placeholder=""
              v-model="fp.os_ver"
            />
            <div class="flex gap-15">
              <div class="flex-1">
                <Input
                  id="os_mem"
                  name="os_mem"
                  label="内存"
                  type="text"
                  placeholder=""
                  v-model="fp.os_mem"
                />
              </div>
              <div class="flex-1">
                <Input
                  id="proc_num"
                  name="proc_num"
                  label="CPU 数量"
                  type="text"
                  placeholder=""
                  v-model="fp.proc_num"
                />
              </div>
            </div>

            <div class="flex gap-15">
              <div class="flex-1">
                <Input
                  id="audio"
                  name="audio"
                  label="音频噪音"
                  type="text"
                  placeholder=""
                  v-model="fp.audio"
                />
              </div>
              <div class="flex-1">
                <Input
                  id="css"
                  name="css"
                  label="Css 噪音"
                  type="text"
                  placeholder=""
                  v-model="fp.css"
                />
              </div>
            </div>
            <div class="flex gap-15">
              <div class="flex-1">
                <Input
                  id="cv_n"
                  name="cv_n"
                  label="Canvas 噪音(n)"
                  type="text"
                  placeholder=""
                  v-model="fp.cv_n"
                />
              </div>
              <div class="flex-1">
                <Input
                  id="cv_s"
                  name="cv_s"
                  label="Canvas 噪音(s)"
                  type="text"
                  placeholder=""
                  v-model="fp.cv_s"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>

    <template #footer>
      <button
        @click="showModal = false"
        class="px-4 py-2 text-gray-600 hover:text-gray-800"
      >
        取消
      </button>
      <button
        @click="handleConfirm"
        class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        确认
      </button>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { defineComponent, ref } from "vue";
import Modal from "@/components/Modal/index.vue";
import ComBox from "@/components/Select/CombBox/index.vue";
import Input from "./Input.vue";
import { FingerPrintModel } from "@/lib/types";

const gpu_options = [
  { value: "1", label: "Wade Cooper" },
  { value: "2", label: "Arlene Mccoy" },
  { value: "3", label: "Devon Webb" },
  { value: "4", label: "Tom Cook" },
  { value: "5", label: "Tanya Fox" },
  { value: "6", label: "Hellen Schmidt" },
  { value: "7", label: "Hellen Schmidt" },
  { value: "8", label: "Hellen Schmidt" },
  { value: "9", label: "Hellen Schmidt" },
  { value: "10", label: "Hellen Schmidt" },
];

const fp = ref<FingerPrintModel>({
  gl_ven: "NVIDIA Corporation", // 显卡厂商，例如 NVIDIA
  gl_rend: "NVIDIA GeForce RTX 3080", // 显卡渲染器型号
  gl_rd: 536.23, // 显卡驱动版本号
  os_ver: "Windows 11 Pro", // 系统版本
  os_mem: 32, // 系统内存，单位通常为 GB，这里表示 32GB
  proc_num: 12, // CPU 逻辑处理器数量，例如 12 核心
  audio: 0.142, // 音频噪音指纹，假设为某个浮点值
  cv_n: 0.472, // canvas 随机浮点数，范围 0-0.5
  cv_s: "c4f9b", // canvas 随机 a-f 的字符，假设为 5 位十六进制
  p: "blocked", // 端口扫描防护状态，假设为字符串表示
  css: 7, // css 字体随机值，范围 0-19
  h: 1080, // 屏幕高度，单位像素
  w: 1920, // 屏幕宽度，单位像素
  c_r: 4, // ClientRects 的某个值，假设为整数
  la: 40.7128, // 纬度，例如纽约的纬度
  lo: -74.006, // 经度，例如纽约的经度
  tz: "America/New_York", // 时区
  lang: "en-US,zh-CN", // 语言数组，表示支持英语和中文
  v_l: "win32", // win，可能表示操作系统平台
  f_l: ["Arial", "Times New Roman", "Helvetica"], // 字体列表，假设为数组
});
const showModal = defineModel({ default: () => false, type: Boolean });

const handleConfirm = () => {
  alert("确认操作");
  showModal.value = false;
};

defineComponent({
  name: "FpEditModal",
});

function customFilter(option: { label: string; value: string }, query: any) {
  return option.label.includes(query) || option.value.includes(query);
}
</script>
