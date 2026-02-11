import { request } from "@/utils/axiosRequest.js";

// 用户相关API
export const userApi = {
    // 获取用户信息
    getAllUser(params) {
        return request.get('customers', params)
    },
    addUser(data) {
        return request.post('addCustomers', data)
    }
}
