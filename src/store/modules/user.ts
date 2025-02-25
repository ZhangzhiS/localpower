import { DEVICE_CODE, DID, TOKEN_KEY, UID } from "@/enums";
import apis from "@/services/apis";
import { store } from "@/store";
import { DeviceInfoResp, UserInfo } from "@/lib/types";

import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserStore = defineStore("user", () => {
  const user_id = ref<string>(localStorage.getItem(UID) || "");
  const device_id = ref<string>(localStorage.getItem(DID) || "");
  const device_code = ref<string>(localStorage.getItem(DEVICE_CODE) || "" );
  const token = ref<string>(localStorage.getItem(TOKEN_KEY) || "");
  const user = ref<UserInfo>({
    user_id: "",
    email: "",
  });
  const device = ref<DeviceInfoResp>({
    device_id: "",
    user_id: "",
    status: 0,
    vip_expire: "",
  })

  async function login(email: string, password: string) {
    const loginRes = await apis.login({
      email: email,
      password: password,
    });
    localStorage.setItem(UID, loginRes.data.user_id);
    user_id.value = loginRes.data.user_id;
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
    localStorage.setItem(TOKEN_KEY, resp.data.token_type + ' ' + resp.data.access_token)
  }

  async function getDeviceInfo() {
    const device_code = localStorage.getItem(DEVICE_CODE);
    if (!device_code) {
      return false
    }
    console.log("getDeviceInfo", user_id.value, device_code);
    const getDeviceInfoRes = await apis.getDeviceInfo({
      user_id: user_id.value,
      device_code: device_code,
    });
    console.log("getDeviceInfo success", getDeviceInfoRes);
    
    if (getDeviceInfoRes.code === 0) {
      device_id.value = getDeviceInfoRes.data.device_id
    } else if (getDeviceInfoRes.code === 1) {
      const deviceRes = await apis.registerDevice({
        user_id: user_id.value,
        device_code: device_code,
        device_info: {osinfo: {platform: "macos"}},
      })
      device_id.value = deviceRes.data.device_id
    }
    localStorage.setItem(DID, device_id.value);
    await getAccessToken(user_id.value, device_id.value)
    return true;
  }

  async function getAccountDetail() {
    const accountDetailRes = await apis.getMe();
    user.value = accountDetailRes.data.user;
    device.value = accountDetailRes.data.device;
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
    user,
    device,

    //actions
    login,
    register,
    verifyEmailCode,
    sendEmailCode,
    getAccessToken,
    isLoggedIn,
    getDeviceInfo,
    getAccountDetail,
  };
});

export function useUserStoreHook() {
  return useUserStore(store);
}
