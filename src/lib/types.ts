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

export interface FingerPrintModel {
  gl_ven: string; // 显卡的厂商
  gl_rend: string; // 显卡的渲染器
  gl_rd: number; // 显卡的驱动版本
  os_ver: string; // 系统版本
  os_mem: number; // 系统内存
  proc_num: number; // CPU的逻辑处理器数量
  audio: number; // 音频噪音指纹
  cv_n: number; // canvas 随机 0-0.5 的浮点数
  cv_s: string; // canvas 随机 a-f 的字符
  p: string; // 端口扫描防护
  css: number; // css 字体 随机 0-19
  h: number; // 屏幕高度
  w: number; // 屏幕宽度
  c_r: number; // ClientRects
  la: number; // 纬度
  lo: number; // 经度
  tz: string; // 时区
  lang: string; // 语言数组
  v_l: any; // win
  f_l: any; // 字体列表
}

export interface BaseResponse<T> {
  code: number;
  msg: string;
  data: T;
}
export interface LoginUserReq {
  /** 账号 */
  email: string;
  /** 密码 */
  password: string;
}

export interface LoginResp {
  user_id: string;
}

export interface VerifyEmailCodeReq {
  email: string;
  code: string;
}

export interface GetDeviceInfoReq {
  user_id: string;
  device_code: string;
}

export interface RegisterDeviceReq {
  user_id: string;
  device_code: string;
  device_info: any;
}

export interface GetAccessTokenResp {
  token_type: string;
  access_token: string;
}

export interface DeviceInfoResp {
  device_id: string;
  user_id: string;
  status: number;
  vip_expire: string;
}

export interface MeResponse {
  user: UserInfo;
  device: DeviceInfoResp;
}
