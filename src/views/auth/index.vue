<template>
  <div class="flex flex-wrap w-full">
    <div class="flex flex-col w-full md:w-1/2">
      <div class="flex justify-center pt-6 md:justify-start md:pl-12 md:-mb-24">
        <a href="https://github.com" target="_blank" class="p-3 text-l font-bold text-white bg-black">
          {{ VITE_APP_NAME }}.
        </a>
      </div>
      <div class="flex flex-col justify-center px-8 pt-8 my-auto md:justify-start md:pt-0 md:px-24 lg:px-32">
        <p class="text-3xl text-center">Welcome.</p>
        <form class="flex flex-col pt-3 md:pt-8">
          <div class="flex flex-col pt-4">
            <div class="flex relative">
              <span
                class="inline-flex items-center px-3 border-t bg-white border-l border-b border-gray-300 text-gray-500 shadow-sm text-sm">
                <AuthEmail />
              </span>
              <input v-model="email" @input="validateEmailInput" type="text" id="email"
                class="flex-1 appearance-none border border-gray-300 w-full py-2 px-4 bg-white text-gray-700 placeholder-gray-400 shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Email" />
            </div>
            <p v-if="emailValidateMsg.length > 0" class="mt-2 text-sm text-red-600">
              {{ emailValidateMsg }}
            </p>
          </div>
          <div :class="[
            'flex flex-col pt-4',
            pageName === AuthPageEnum.Login ? 'mb-12' : 'mb-4',
          ]">
            <div class="flex relative">
              <span
                class="inline-flex items-center px-3 border-t bg-white border-l border-b border-gray-300 text-gray-500 shadow-sm text-sm">
                <AuthLock />
              </span>
              <input v-model="password" @input="validatePasswordInput" type="password" id="password"
                class="flex-1 appearance-none border border-gray-300 w-full py-2 px-4 bg-white text-gray-700 placeholder-gray-400 shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Password" />
            </div>
            <p v-if="passwordValidateMsg.length > 0" class="mt-2 text-sm text-red-600">
              {{ passwordValidateMsg }}
            </p>
          </div>
          <div v-if="pageName === AuthPageEnum.Register" class="flex flex-col mb-12">
            <div class="flex relative">
              <span
                class="inline-flex items-center px-3 border-t bg-white border-l border-b border-gray-300 text-gray-500 shadow-sm text-sm">
                <AuthLock />
              </span>
              <input @input="validateConfirmPasswordInput" v-model="confirm_password" type="password"
                id="confirm_password"
                class="flex-1 appearance-none border border-gray-300 w-full py-2 px-4 bg-white text-gray-700 placeholder-gray-400 shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Confirm Password" />
            </div>
            <p v-if="confirmPasswordValidateMsg.length > 0" class="mt-2 text-sm text-red-600">
              {{ confirmPasswordValidateMsg }}
            </p>
          </div>
          <button @click="onSubmit" type="submit"
            class="w-full px-4 py-2 text-base font-semibold text-center text-white transition duration-200 ease-in bg-black shadow-md hover:text-black hover:bg-white focus:outline-none focus:ring-2">
            <span class="w-full"> Submit </span>
          </button>
        </form>
        <AuthPageChange v-model="pageName" />
      </div>
    </div>
    <div class="w-1/2 shadow-2xl">
      <img class="hidden object-cover w-full h-screen md:block" src="@/assets/auto.png" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import AuthPageChange from "./components/AuthPageChange.vue";
import { AuthPageEnum } from "./dataSet";
import AuthEmail from "@/components/icons/AuthEmail.vue";
import AuthLock from "@/components/icons/AuthLock.vue";
import { useUserStore } from "@/store/modules/user";
import { toast } from "@/lib/toast";

const userStore = useUserStore();

const { VITE_APP_NAME } = import.meta.env;

const pageName = ref(AuthPageEnum.Login);

const email = ref<string>("781029588@qq.com");
const password = ref<string>("qqww123..0");
const confirm_password = ref<string>("");
const emailValidateMsg = ref("");
const passwordValidateMsg = ref("");
const confirmPasswordValidateMsg = ref("");

// const router = useRouter();

const onSubmit = async () => {
  if (pageName.value === AuthPageEnum.Login) {
    const loginRes = await userStore.login(email.value, password.value);
    console.log(1111, loginRes)
    toast.success("Login successful");
  } else if (pageName.value === AuthPageEnum.Register) {
    await userStore.register(email.value, password.value);
    pageName.value = AuthPageEnum.Login;
  } else {
    console.log("Not implemented yet");
  }
};

const validateEmailInput = (event: any) => {
  const regex = /\w[-\w.+]*@([A-Za-z0-9][-A-Za-z0-9]+\.)+[A-Za-z]{2,14}/;
  if (!regex.test(event.target.value)) {
    emailValidateMsg.value = "邮箱格式不正确";
  } else {
    emailValidateMsg.value = "";
  }
};

const validatePasswordInput = (event: any) => {
  if (event.target.value.length < 8) {
    passwordValidateMsg.value = "密码至少8位";
  } else {
    passwordValidateMsg.value = "";
  }
};

const validateConfirmPasswordInput = () => {
  if (password.value == confirm_password.value) {
    confirmPasswordValidateMsg.value = "";
  } else {
    confirmPasswordValidateMsg.value = "两次输入的密码不一致";
  }
};

</script>
