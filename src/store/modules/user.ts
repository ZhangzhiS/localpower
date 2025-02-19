import { UID } from '@/enums';
import apis from '@/services/apis';
import { store } from '@/store'

import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {

  async function login(email: string, password: string) {
    const loginRes = await apis.login({
      email: email,
      password: password,
    });
    console.log('login success', loginRes)
    localStorage.setItem(UID, loginRes.user_id)
  }

  async function register(email: string, password: string) {
    const registerRes = await apis.register({
      email: email,
      password: password,
    });
    if (registerRes) {
      console.log('register success')
    }
  }

  async function sendEmailCode(email: string) {
    const sendEmailCodeRes = await apis.sendEmailCode(email);
    console.log('sendEmailCode success', sendEmailCodeRes)
    return true
  }

  async function verifyEmailCode(email: string, code: string): Promise<boolean> {
    const verifyRes = await apis.verifyEmailCode({
      email: email,
      code: code,
    });
    console.log('verifyEmailCode success', verifyRes)
    return true
  }

  async function getAccessToken(user_id: string, device_id: string) {
    console.log('getAccessToken', user_id, device_id)
  }

  return {
    login,
    register,
    verifyEmailCode,
    sendEmailCode,
    getAccessToken,
  }
})

export function useUserStoreHook() {
  return useUserStore(store)
}
