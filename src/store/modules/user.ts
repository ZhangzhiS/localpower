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
    // if (loginRes) {
    //   console.log('login success', loginRes)
    // }
    return loginRes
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

  return {
    login,
    register
  }
})

export function useUserStoreHook() {
  return useUserStore(store)
}
