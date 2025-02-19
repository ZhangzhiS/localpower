<template>
  <button class="btn-container my-6 ml-5">
    <span class="inner-wrapper">
      <span class="text">
        <p>Upgrade to</p>
        <p class="pro">PRO</p>
      </span>
      <span class="icon">
        <svg viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
          ></path>
        </svg>
      </span>
    </span>
  </button>
</template>
<script setup lang="ts">
import { defineComponent } from "vue";
defineComponent({
  name: "UpgradePro",
});
</script>
<style scoped>
/* From Uiverse.io by vinodjangid07 */
.btn-container {
  width: fit-content;
  height: fit-content;
  border: none;
  background-color: #ebebeb;
  padding: 5px;
  /* 缩小一半 */
  border-radius: 5px;
  /* 缩小一半 */
  box-shadow: 0px 1px 2.5px #e1e1e1;
  /* 缩小一半 */
  transition: 0.2s;
}

.inner-wrapper {
  width: fit-content;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f7f7f7;
  border-radius: 2.5px;
  /* 缩小一半 */
  padding: 4px 7.5px;
  /* 缩小一半 */
  box-shadow: 0px 2px 5px #d3d3d3;
  /* 缩小一半 */
  gap: 25px;
  /* 缩小一半 */
  transition: 0.2s;
}

.text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  /* 缩小一半 */
}

.text p {
  font-size: 0.6em;
  /* 缩小一半 */
  font-weight: 600;
  color: rgb(140, 140, 140);
}

.text .pro {
  background-color: black;
  color: white;
  padding: 2px 4px;
  /* 缩小一半 */
  border-radius: 2.5px;
  /* 缩小一半 */
}

.icon {
  width: 20px;
  /* 缩小一半 */
  height: 20px;
  /* 缩小一半 */
  background-color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: rotate(45deg);
  transition: 0.2s;
}

.icon svg {
  width: 7.5px;
  /* 缩小一半 */
}

.btn-container:active {
  transform: scale(1);
}

.btn-container:active .inner-wrapper {
  transform: scale(0.97);
}

.btn-container:hover .icon {
  transform: rotate(0deg);
}
</style>
