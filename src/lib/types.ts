/**响应请求体*/
export type ServiceResponse = {
  /** 错误码 */
  code: number;
  /** 错误消息 */
  msg: string;
  /** 数据 */
  data: any;
};

export interface UserInfo {
  user_id: string;
  email: string;
  invite_code?: string;
}

export interface BaseResponse<T> {
  code: number;
  msg: string;
  data: T;
}
export interface LoginUserReq  {
  /** 账号 */
  email: string;
  /** 密码 */
  password: string;
};

export interface LoginResp  {
  user_id: string;
};

export interface VerifyEmailCodeReq  {
  email: string;
  code: string;
};

export interface GetDeviceInfoReq  {
  user_id: string;
  device_code: string;
};


export interface RegisterDeviceReq  {
  user_id: string;
  device_code: string;
  device_info: any
}

export interface GetAccessTokenResp  {
  token_type: string;
  access_token: string;
};

export interface DeviceInfoResp  {
  device_id: string;
  user_id: string;
  status: number;
  vip_expire: string;
}

export interface MeResponse {
  user: UserInfo;
  device: DeviceInfoResp
}
