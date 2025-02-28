<template>
  <router-view></router-view>
</template>
<script setup lang="ts">
  
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { invoke } from "@tauri-apps/api/core";

import Database from '@tauri-apps/plugin-sql';

const router = useRouter();
// invoke('get_app_path').then((path) => console.log(111111, path));
onMounted( async () => {
  // 获取设备 code
  const db = await Database.load('sqlite:./localPower.db');
  console.log(1111, db);
  // await db.execute('CREATE TABLE IF NOT EXISTS device_code (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT)');
  const deviceCode = await invoke("get_machine_id")
  if (!deviceCode) {
    console.log("Failed to get device code");
    router.replace({ path: "/err" });
    return;
  }
  // const res = await db.execute('INSERT INTO device_code (code) VALUES (?)', [deviceCode]);
  const code = await db.select('SELECT * FROM device_code');
  console.log(2222, code);
  localStorage.setItem("deviceCode", deviceCode as string);
})

</script>
