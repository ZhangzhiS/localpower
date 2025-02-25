import { URLEnum } from '@/enums'

const { VITE_SERVICE_URL } = import.meta.env
// 本地配置到 .env.development 里面修改。生产配置在 .env.production 里面
const prefix = VITE_SERVICE_URL + "/api/v1/"

export default {

  // auth相关
  login: `${prefix + URLEnum.AUTH}/login`,
  register: `${prefix + URLEnum.AUTH}/register`,
  verifyEmailCode: `${prefix + URLEnum.AUTH}/verify/code`,
  sendEmailCode: `${prefix + URLEnum.AUTH}/email/code`,
  getAccessToken: `${prefix + URLEnum.AUTH}/access/token`,

  // user相关
  getMe: `${prefix + URLEnum.USER}/me`,

  // device相关
  getDeviceInfo: `${prefix + URLEnum.DEVICES}/info`,
  registerDevice: `${prefix + URLEnum.DEVICES}/add`,
}
