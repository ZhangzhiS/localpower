<script setup lang="ts">
import { defineComponent, onMounted, onUnmounted, ref } from "vue";
import { useUserStore } from "@/store/modules/user";

const props = defineProps(["toggleSidebar"]);

const userStore = useUserStore();

const popupRef = ref<HTMLElement | null>(null);
const burgerRef = ref<HTMLElement | null>(null);
const checkboxRef = ref<HTMLInputElement | null>(null);

defineComponent({
  name: "Header",
});

const clickOutsideHandler = (event: MouseEvent) => {
  if (
    popupRef.value &&
    burgerRef.value &&
    checkboxRef.value?.checked &&
    !popupRef.value.contains(event.target as Node) &&
    !burgerRef.value.contains(event.target as Node)
  ) {
    checkboxRef.value.checked = false;
  }
};

onMounted(async () => {
  await userStore.getAccountDetail();
  document.addEventListener("click", clickOutsideHandler);
});

onUnmounted(() => {
  document.removeEventListener("click", clickOutsideHandler);
});
</script>

<template>
  <header class="z-40 flex items-center justify-between w-full h-16">
    <div class="block ml-6 lg:hidden">
      <button @click="props.toggleSidebar"
        class="flex items-center p-2 text-gray-500 bg-white rounded-full shadow-sm text-md">
        <svg width="20" height="20" class="text-gray-400" fill="currentColor" viewBox="0 0 1792 1792"
          xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1664 1344v128q0 26-19 45t-45 19h-1408q-26 0-45-19t-19-45v-128q0-26 19-45t45-19h1408q26 0 45 19t19 45zm0-512v128q0 26-19 45t-45 19h-1408q-26 0-45-19t-19-45v-128q0-26 19-45t45-19h1408q26 0 45 19t19 45zm0-512v128q0 26-19 45t-45 19h-1408q-26 0-45-19t-19-45v-128q0-26 19-45t45-19h1408q26 0 45 19t19 45z">
          </path>
        </svg>
      </button>
    </div>
    <div class="relative z-20 flex flex-col justify-end h-full px-3 md:w-full">
      <div class="relative flex items-center justify-end w-full p-1 space-x-4">
        <!-- link -->

        <!-- <button class="flex items-center p-2 text-gray-400 bg-white rounded-full shadow-sm hover:text-gray-700 text-md"> -->
        <!--   <svg width="20" height="20" class="" fill="currentColor" viewBox="0 0 1792 1792" -->
        <!--     xmlns="http://www.w3.org/2000/svg"> -->
        <!--     <path -->
        <!--       d="M1520 1216q0-40-28-68l-208-208q-28-28-68-28-42 0-72 32 3 3 19 18.5t21.5 21.5 15 19 13 25.5 3.5 27.5q0 40-28 68t-68 28q-15 0-27.5-3.5t-25.5-13-19-15-21.5-21.5-18.5-19q-33 31-33 73 0 40 28 68l206 207q27 27 68 27 40 0 68-26l147-146q28-28 28-67zm-703-705q0-40-28-68l-206-207q-28-28-68-28-39 0-68 27l-147 146q-28 28-28 67 0 40 28 68l208 208q27 27 68 27 42 0 72-31-3-3-19-18.5t-21.5-21.5-15-19-13-25.5-3.5-27.5q0-40 28-68t68-28q15 0 27.5 3.5t25.5 13 19 15 21.5 21.5 18.5 19q33-31 33-73zm895 705q0 120-85 203l-147 146q-83 83-203 83-121 0-204-85l-206-207q-83-83-83-203 0-123 88-209l-88-88q-86 88-208 88-120 0-204-84l-208-208q-84-84-84-204t85-203l147-146q83-83 203-83 121 0 204 85l206 207q83 83 83 203 0 123-88 209l88 88q86-88 208-88 120 0 204 84l208 208q84 84 84 204z"> -->
        <!--     </path> -->
        <!--   </svg> -->
        <!-- </button> -->

        <!-- 通知 -->

        <!-- <button class="flex items-center p-2 text-gray-400 bg-white rounded-full shadow-sm hover:text-gray-700 text-md"> -->
        <!--   <svg width="20" height="20" class="text-gray-400" fill="currentColor" viewBox="0 0 1792 1792" -->
        <!--     xmlns="http://www.w3.org/2000/svg"> -->
        <!--     <path -->
        <!--       d="M912 1696q0-16-16-16-59 0-101.5-42.5t-42.5-101.5q0-16-16-16t-16 16q0 73 51.5 124.5t124.5 51.5q16 0 16-16zm816-288q0 52-38 90t-90 38h-448q0 106-75 181t-181 75-181-75-75-181h-448q-52 0-90-38t-38-90q50-42 91-88t85-119.5 74.5-158.5 50-206 19.5-260q0-152 117-282.5t307-158.5q-8-19-8-39 0-40 28-68t68-28 68 28 28 68q0 20-8 39 190 28 307 158.5t117 282.5q0 139 19.5 260t50 206 74.5 158.5 85 119.5 91 88z"> -->
        <!--     </path> -->
        <!--   </svg> -->
        <!-- </button> -->

        <!-- 分割线 -->

        <!-- <span class="w-1 h-8 bg-gray-200 rounded-lg"> </span> -->

        <a href="#" class="relative block">
          <img alt="profil" src="https://www.tailwind-kit.com/images/person/1.jpg"
            class="mx-auto object-cover rounded-full h-10 w-10" />
        </a>
        <button class="flex items-center text-gray-500 dark:text-white text-md">
          {{ userStore.user.email }}
          <label class="popup ml-2" ref="popupRef">
            <input type="checkbox" ref="checkboxRef" />
            <div class="burger" tabindex="0" ref="burgerRef">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <nav class="popup-window">
              <legend>Actions</legend>
              <ul>
                <li>
                  <button>
                    <svg stroke-linejoin="round" stroke-linecap="round" stroke-width="2" stroke="currentColor"
                      fill="none" viewBox="0 0 24 24" height="14" width="14" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle r="4" cy="7" cx="9"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                    <span>Profile</span>
                  </button>
                </li>
                <!-- <li> -->
                <!--   <button> -->
                <!--     <svg stroke-linejoin="round" stroke-linecap="round" stroke-width="2" stroke="currentColor" -->
                <!--       fill="none" viewBox="0 0 24 24" height="14" width="14" xmlns="http://www.w3.org/2000/svg"> -->
                <!--       <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path> -->
                <!--       <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path> -->
                <!--     </svg> -->
                <!--     <span>Magic Link</span> -->
                <!--   </button> -->
                <!-- </li> -->
                <hr />
                <!-- <li> -->
                <!--   <button> -->
                <!--     <svg stroke-linejoin="round" stroke-linecap="round" stroke-width="2" stroke="currentColor" -->
                <!--       fill="none" viewBox="0 0 24 24" height="14" width="14" xmlns="http://www.w3.org/2000/svg"> -->
                <!--       <rect ry="2" rx="2" height="13" width="13" y="9" x="9"></rect> -->
                <!--       <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path> -->
                <!--     </svg> -->
                <!--     <span>Clone</span> -->
                <!--   </button> -->
                <!-- </li> -->
                <!-- <li> -->
                <!--   <button> -->
                <!--     <svg stroke-linejoin="round" stroke-linecap="round" stroke-width="2" stroke="currentColor" -->
                <!--       fill="none" viewBox="0 0 24 24" height="14" width="14" xmlns="http://www.w3.org/2000/svg"> -->
                <!--       <polygon points="16 3 21 8 8 21 3 21 3 16 16 3"></polygon> -->
                <!--     </svg> -->
                <!--     <span>Edit</span> -->
                <!--   </button> -->
                <!-- </li> -->
                <!-- <hr /> -->
                <li>
                  <button>
                    <svg stroke-linejoin="round" stroke-linecap="round" stroke-width="2" stroke="currentColor"
                      fill="none" viewBox="0 0 24 24" height="14" width="14" xmlns="http://www.w3.org/2000/svg">
                      <line y2="18" x2="6" y1="6" x1="18"></line>
                      <line y2="18" x2="18" y1="6" x1="6"></line>
                    </svg>
                    <span>Logout</span>
                  </button>
                </li>
              </ul>
            </nav>
          </label>
        </button>
      </div>
    </div>
  </header>
</template>
<style scoped>
/* The design is inspired from the mockapi.io */

.popup {
  --burger-line-width: 1.125em;
  --burger-line-height: 0.125em;
  --burger-offset: 0.625em;
  --burger-bg: rgba(0, 0, 0, 0.07);
  --burger-color: #333;
  --burger-line-border-radius: 0.1875em;
  --burger-diameter: 2.125em;
  --burger-btn-border-radius: calc(var(--burger-diameter) / 2);
  --burger-line-transition: 0.3s;
  --burger-transition: all 0.1s ease-in-out;
  --burger-hover-scale: 1.1;
  --burger-active-scale: 0.95;
  --burger-enable-outline-color: var(--burger-bg);
  --burger-enable-outline-width: 0.125em;
  --burger-enable-outline-offset: var(--burger-enable-outline-width);
  /* nav */
  --nav-padding-x: 0.25em;
  --nav-padding-y: 0.625em;
  --nav-border-radius: 0.375em;
  --nav-border-color: #ccc;
  --nav-border-width: 0.0625em;
  --nav-shadow-color: rgba(0, 0, 0, 0.2);
  --nav-shadow-width: 0 1px 5px;
  --nav-bg: #eee;
  --nav-font-family: Menlo, Roboto Mono, monospace;
  --nav-default-scale: 0.8;
  --nav-active-scale: 1;
  --nav-position-left: unset;
  --nav-position-right: 0;
  /* if you want to change sides just switch one property */
  /* from properties to "unset" and the other to 0 */
  /* title */
  --nav-title-size: 0.625em;
  --nav-title-color: #777;
  --nav-title-padding-x: 1rem;
  --nav-title-padding-y: 0.25em;
  /* nav button */
  --nav-button-padding-x: 1rem;
  --nav-button-padding-y: 0.375em;
  --nav-button-border-radius: 0.375em;
  --nav-button-font-size: 12px;
  --nav-button-hover-bg: #6495ed;
  --nav-button-hover-text-color: #fff;
  --nav-button-distance: 0.875em;
  /* underline */
  --underline-border-width: 0.0625em;
  --underline-border-color: #ccc;
  --underline-margin-y: 0.3125em;
}

/* popup settings 👆 */

.popup {
  display: inline-block;
  text-rendering: optimizeLegibility;
  position: relative;
}

.popup input {
  display: none;
}

.burger {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  background: var(--burger-bg);
  width: var(--burger-diameter);
  height: var(--burger-diameter);
  border-radius: var(--burger-btn-border-radius);
  border: none;
  cursor: pointer;
  overflow: hidden;
  transition: var(--burger-transition);
  outline: var(--burger-enable-outline-width) solid transparent;
  outline-offset: 0;
}

.burger span {
  height: var(--burger-line-height);
  width: var(--burger-line-width);
  background: var(--burger-color);
  border-radius: var(--burger-line-border-radius);
  position: absolute;
  transition: var(--burger-line-transition);
}

.burger span:nth-child(1) {
  top: var(--burger-offset);
}

.burger span:nth-child(2) {
  bottom: var(--burger-offset);
}

.burger span:nth-child(3) {
  top: 50%;
  transform: translateY(-50%);
}

.popup-window {
  transform: scale(var(--nav-default-scale));
  visibility: hidden;
  opacity: 0;
  position: absolute;
  padding: var(--nav-padding-y) var(--nav-padding-x);
  background: var(--nav-bg);
  font-family: var(--nav-font-family);
  color: var(--nav-text-color);
  border-radius: var(--nav-border-radius);
  box-shadow: var(--nav-shadow-width) var(--nav-shadow-color);
  border: var(--nav-border-width) solid var(--nav-border-color);
  top: calc(var(--burger-diameter) + var(--burger-enable-outline-width) + var(--burger-enable-outline-offset));
  left: var(--nav-position-left);
  right: var(--nav-position-right);
  transition: var(--burger-transition);
}

.popup-window legend {
  padding: var(--nav-title-padding-y) var(--nav-title-padding-x);
  margin: 0;
  color: var(--nav-title-color);
  font-size: var(--nav-title-size);
  text-transform: uppercase;
}

.popup-window ul {
  margin: 0;
  padding: 0;
  list-style-type: none;
}

.popup-window ul button {
  outline: none;
  width: 100%;
  border: none;
  background: none;
  display: flex;
  align-items: center;
  color: var(--burger-color);
  font-size: var(--nav-button-font-size);
  padding: var(--nav-button-padding-y) var(--nav-button-padding-x);
  white-space: nowrap;
  border-radius: var(--nav-button-border-radius);
  cursor: pointer;
  column-gap: var(--nav-button-distance);
}

.popup-window ul li:nth-child(1) svg,
.popup-window ul li:nth-child(2) svg {
  color: cornflowerblue;
}

.popup-window ul li:nth-child(3) svg,
.popup-window ul li:nth-child(4) svg,
.popup-window ul li:nth-child(5) svg,
.popup-window ul li:nth-child(6) svg,
.popup-window ul li:nth-child(7) svg {
  color: red;
}

.popup-window hr {
  margin: var(--underline-margin-y) 0;
  border: none;
  border-bottom: var(--underline-border-width) solid var(--underline-border-color);
}

/* actions */

.popup-window ul button:hover,
.popup-window ul button:focus-visible,
.popup-window ul button:hover svg,
.popup-window ul button:focus-visible svg {
  color: var(--nav-button-hover-text-color);
  background: var(--nav-button-hover-bg);
}

.burger:hover {
  transform: scale(var(--burger-hover-scale));
}

.burger:active {
  transform: scale(var(--burger-active-scale));
}

.burger:focus:not(:hover) {
  outline-color: var(--burger-enable-outline-color);
  outline-offset: var(--burger-enable-outline-offset);
}

.popup input:checked+.burger span:nth-child(1) {
  top: 50%;
  transform: translateY(-50%) rotate(45deg);
}

.popup input:checked+.burger span:nth-child(2) {
  bottom: 50%;
  transform: translateY(50%) rotate(-45deg);
}

.popup input:checked+.burger span:nth-child(3) {
  transform: translateX(calc(var(--burger-diameter) * -1 - var(--burger-line-width)));
}

.popup input:checked~nav {
  transform: scale(var(--nav-active-scale));
  visibility: visible;
  opacity: 1;
}
</style>
