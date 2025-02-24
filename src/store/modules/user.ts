import { DEVICE_CODE, DID, TOKEN_KEY, UID } from "@/enums";
import apis from "@/services/apis";
import { store } from "@/store";

import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserStore = defineStore("user", () => {
  const user_id = ref<string>("");
  const device_id = ref<string>("");
  const device_code = ref<string>("");
  const token = ref<string>("");

  async function login(email: string, password: string) {
    const loginRes = await apis.login({
      email: email,
      password: password,
    });
    console.log("login success", loginRes);
    localStorage.setItem(UID, loginRes.user_id);
  }

  async function register(email: string, password: string) {
    const registerRes = await apis.register({
      email: email,
      password: password,
    });
    if (registerRes) {
      console.log("register success");
    }
  }

  async function sendEmailCode(email: string) {
    const sendEmailCodeRes = await apis.sendEmailCode(email);
    console.log("sendEmailCode success", sendEmailCodeRes);
    return true;
  }

  async function verifyEmailCode(
    email: string,
    code: string,
  ): Promise<boolean> {
    const verifyRes = await apis.verifyEmailCode({
      email: email,
      code: code,
    });
    console.log("verifyEmailCode success", verifyRes);
    return true;
  }

  async function getAccessToken(user_id: string, device_id: string) {
    console.log("getAccessToken", user_id, device_id);
    const resp = await apis.getAccessToken(user_id, device_id);
    localStorage.setItem(TOKEN_KEY, resp.token_type + ' ' + resp.access_token)
  }

  async function getDeviceInfo(user_id: string) {
    const device_code = localStorage.getItem(DEVICE_CODE);
    if (!device_code) {
      return false
    }
    console.log("getDeviceInfo", user_id, device_code);
    const getDeviceInfoRes = await apis.getDeviceInfo({
      user_id: user_id,
      device_code: device_code,
    });
    console.log("getDeviceInfo success", getDeviceInfoRes);
    return true;
  }

  function isLoggedIn(): boolean {
    const l_user_id = localStorage.getItem(UID);
    const l_device_id = localStorage.getItem(DID);
    const l_token = localStorage.getItem(TOKEN_KEY);
    if (!l_user_id || !l_device_id || !l_token) {
      return false;
    }
    user_id.value = l_user_id;
    device_id.value = l_device_id;
    token.value = l_token;
    return true;
  }

  return {
    //state
    user_id,
    device_id,
    device_code,

    //actions
    login,
    register,
    verifyEmailCode,
    sendEmailCode,
    getAccessToken,
    isLoggedIn,
    getDeviceInfo,
  };
});

export function useUserStoreHook() {
  return useUserStore(store);
}
