/**响应请求体*/
export type ServiceResponse = {
  /** 成功标识true or false */
  success: boolean;
  /** 错误码 */
  errCode: number;
  /** 错误消息 */
  errMsg: string;
  /** 数据 */
  data: any;
};

export type LoginUserReq = {
  /** 账号 */
  email: string;
  /** 密码 */
  password: string;
};

export type LoginResp = {
  user_id: string;
};

export type VerifyEmailCodeReq = {
  email: string;
  code: string;
};

export type GetDeviceInfoReq = {
  user_id: string;
  device_code: string;
};

export type GetAccessTokenResp = {
  token_type: string;
  access_token: string;
};

export type DeviceInfoResp = {
  device_id: string;
  user_id: string;
  status: number;
  vip_expire: string;
}
