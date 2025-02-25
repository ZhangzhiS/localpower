<template>
  <div class="relative h-screen overflow-hidden bg-indigo-900">
    <img src="@/assets/auto.png" class="absolute object-cover w-full h-full" />
    <div class="absolute inset-0 bg-black opacity-25"></div>
    <div class="container relative z-10 flex items-center px-6 py-32 mx-auto md:px-12 xl:py-40">
      <div class="relative z-10 flex flex-col items-center w-full font-mono">
        <h1 class="mt-4 text-5xl font-extrabold leading-tight text-center text-white">
          Can&#x27;t Generate Device Code!
        </h1>
        <h2 class="mt-4 text-5xl font-extrabold leading-tight text-center text-white">
          Please ReStart Or Contact TG@xuxu
        </h2>
        <p class="font-extrabold text-white text-8xl my-44 animate-bounce">
          <a @click="quitProgress">Quit Local Power</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { exit } from "@tauri-apps/plugin-process";


const quitProgress = () => {
  exit();
};

</script>
