import request from "@/lib/request";
import {
  LoginResp,
  LoginUserReq,
  VerifyEmailCodeReq,
  GetDeviceInfoReq,
  GetAccessTokenResp,
  DeviceInfoResp,
  RegisterDeviceReq,
  BaseResponse,
  MeResponse
} from "@/lib/types";
import urls from "@/lib/urls";

const GET = <T>(url: string, params?: any, abort?: AbortController) => request.get<T>(url, params, abort)
const POST = <T>(url: string, params?: any, abort?: AbortController) => request.post<T>(url, params, abort);
// const PUT = <T>(url: string, params?: any, abort?: AbortController) => request.put<T>(url, params, abort)
// const DELETE = <T>(url: string, params?: any, abort?: AbortController) => request.delete<T>(url, params, abort)

export default {
  // 用户登录接口
  // @param user - 登录用户信息，包含用户名和密码等字段，类型为LoginUserReq
  // @param abort - 可选的AbortController实例，用于取消请求
  // @returns 返回一个Promise，解析为字符串类型的token或认证信息
  login: (user: LoginUserReq, abort?: AbortController) => POST<BaseResponse<LoginResp>>(urls.login, user, abort),
  register: (user: LoginUserReq, abort?: AbortController) => POST<string>(urls.register, user, abort),
  sendEmailCode: (email: string, abort?: AbortController) => POST<string>(urls.sendEmailCode, { email }, abort),
  verifyEmailCode: (body: VerifyEmailCodeReq, abort?: AbortController) => POST<BaseResponse<string>>(urls.verifyEmailCode, body, abort),
  getAccessToken: (user_id: string, device_id: string) => POST<BaseResponse<GetAccessTokenResp>>(urls.getAccessToken, { user_id, device_id }),
  getMe: () => GET<BaseResponse<MeResponse>>(urls.getMe),
  getDeviceInfo: (params: GetDeviceInfoReq, abort?: AbortController) => GET<BaseResponse<DeviceInfoResp>>(urls.getDeviceInfo, params, abort),
  registerDevice: (body: RegisterDeviceReq, abort?: AbortController) => POST<BaseResponse<DeviceInfoResp>>(urls.registerDevice, body, abort),
};
