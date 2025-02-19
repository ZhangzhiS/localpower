import request from '@/lib/request'
import { LoginUserReq } from '@/lib/types'
import urls from '@/lib/urls'

// const GET = <T>(url: string, params?: any, abort?: AbortController) => request.get<T>(url, params, abort)
const POST = <T>(url: string, params?: any, abort?: AbortController) => request.post<T>(url, params, abort)
// const PUT = <T>(url: string, params?: any, abort?: AbortController) => request.put<T>(url, params, abort)
// const DELETE = <T>(url: string, params?: any, abort?: AbortController) => request.delete<T>(url, params, abort)

export default {
  login: (user: LoginUserReq, abort?: AbortController) => POST<string>(urls.login, user, abort),
  register: (user: LoginUserReq, abort?: AbortController) => POST<string>(urls.register, user, abort),
}
