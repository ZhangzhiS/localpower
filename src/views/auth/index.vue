<template>
  <div class="flex flex-wrap w-full">
    <div class="flex flex-col w-full md:w-3/5">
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
          <div v-if="pageName === AuthPageEnum.Register" class="flex flex-col mb-4">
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
          <div v-if="pageName === AuthPageEnum.Register" class="flex flex-col mb-12">
            <div class="flex relative">
              <span
                class="inline-flex items-center px-3 border-t bg-blue border-l border-b border-gray-300 text-gray-500 shadow-sm text-sm">
                <AuthEmail />
              </span>
              <input @input="validateVerificationCodeInput" v-model="verificationCode" type="text" id="verificationCode"
                class="inline-flex flex-1 appearance-none border border-gray-300 w-60 py-2 px-4 bg-white text-gray-700 placeholder-gray-400 shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Verification Code" />
              <button @click="sendVerificationCode" type="button"
                :disabled="countdown > 0"
                :class="[
                  'w-48 px-6 py-2 transition ease-in duration-200 hover:text-white border-2 border-gray-500 focus:outline-none', 
                  countdown > 0 ? 'hover:bg-gray-300': 'hover:bg-gray-800'
                ]">
                {{ countdown > 0 ? `Resend in ${countdown}s` : 'Send Code' }}
              </button>

            </div>
            <p v-if="verificationCodeMsg.length > 0" class="mt-2 text-sm text-red-600">
              {{ verificationCodeMsg }}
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
    <div class="w-2/5 shadow-2xl">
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
import { useRouter } from "vue-router";
import { isEmail, isNumber } from "@/lib/is";

const userStore = useUserStore();

const { VITE_APP_NAME } = import.meta.env;

const pageName = ref(AuthPageEnum.Register);

const email = ref<string>("781029588@qq.com");
const password = ref<string>("qqww123..0");
const confirm_password = ref<string>("");
const emailValidateMsg = ref("");
const passwordValidateMsg = ref("");
const confirmPasswordValidateMsg = ref("");
const verificationCode = ref<string>("");
const verificationCodeMsg = ref("");
const countdown = ref<number>(0);


const router = useRouter();

const onSubmit = async () => {
  if (pageName.value === AuthPageEnum.Login) {
    try {

      await userStore.login(email.value, password.value);
    } catch (error: any) {
      toast.error("Login failed: " + error.message);
      return
    }
    toast.success("Login successful");
    router.push("/")
  } else if (pageName.value === AuthPageEnum.Register) {
    await userStore.register(email.value, password.value);
    pageName.value = AuthPageEnum.Login;
  } else {
  }
};

const validateEmailInput = (event: any) => {
  if (!isEmail(event.target.value)) {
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

const validateConfirmPasswordInput = (_event: any) => {
  if (password.value == confirm_password.value) {
    confirmPasswordValidateMsg.value = "";
  } else {
    confirmPasswordValidateMsg.value = "两次输入的密码不一致";
  }
};

const validateVerificationCodeInput = async (event: any) => {
  if (!isNumber(event.target.value)) {
    event.target.value = event.target.value.slice(0, -1)
  }
  if (verificationCode.value && verificationCode.value.length === 6) {
    await userStore.verifyEmailCode(email.value, verificationCode.value);
  }
}

const sendVerificationCode = async () => {
  if (countdown.value > 0) return;

  // 验证邮箱格式
  if (!isEmail(email.value)) {
    verificationCodeMsg.value = "请输入有效的邮箱地址";
    return;
  }

  try {
    // 这里调用发送验证码的API
    // await userStore.sendVerificationCode(email.value);
    verificationCodeMsg.value = "";
    toast.success("验证码已发送");

    // 开始倒计时
    countdown.value = 60;
    const timer = setInterval(() => {
      countdown.value--;
      if (countdown.value <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  } catch (error) {
    verificationCodeMsg.value = "验证码发送失败，请稍后重试";
  }
};

</script>
