/**响应请求体*/
export type ServiceResponse = {
  /** 成功标识true or false */
  success: boolean
  /** 错误码 */
  errCode: number
  /** 错误消息 */
  errMsg: string
  /** 数据 */
  data: any
}

export type LoginUserReq = {
  /** 账号 */
  email: string
  /** 密码 */
  password: string
}


export type LoginResponse = {
  user_id: string
}


export type VerifyEmailCodeReq = {
  email: string
  code: string
}
