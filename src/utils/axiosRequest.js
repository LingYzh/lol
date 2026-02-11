import axios from 'axios'
import { ElNotification } from "element-plus";
import router from "@/router/index.js";
import confirmDialog from "@/utils/confirmDialog.js";
import {storeToRefs} from "pinia";
import {useAppStore} from "@/stores/app.js";
import {useMessagesStore} from "@/stores/messages.js";

const messages = useMessagesStore()
const { isMobile } = storeToRefs(useAppStore())
// console.log(import.meta.env);
// 创建axios实例
const service = axios.create({
    // API基础URL，可以从环境变量中读取
    // baseURL: import.meta.env.VITE_BASE_URL,
    baseURL: 'http://192.168.124.51:4476/',
    // 请求超时时间
    timeout: 20000,
    // 请求头配置
    headers: {
        'Content-Type': 'application/json;charset=UTF-8'
    }
})

// 请求拦截器
service.interceptors.request.use(
    config => {
        // 在发送请求之前做些什么

        // 添加认证token（如果存在）
        const token = localStorage.getItem('token')
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`
        }

        // 可以在这里添加loading状态
        // console.log('发送请求:', config.method?.toUpperCase(), config.url)

        return config
    },
    error => {
        // 请求错误处理
        console.error('请求错误:', error)
        return Promise.reject(error)
    }
)

// 响应拦截器
service.interceptors.response.use(
    async response => {
        // 2xx范围内的状态码都会触发该函数
        // console.log('接收响应:', response.status, response.config.url)

        // 可以根据后端接口规范进行统一处理
        const {data, code, message, msg} = response.data

        console.log(code)

        if (code === 211) {
            return response.data
        }

        if (code && code != '0') {
            console.log(response)
            messages.add({
                text: msg,
                color: 'error',
                timeout: 7000
            }, isMobile.value)

            return response.data
        }

        // 根据业务需求判断响应结果
        if (code === 200 || response.status === 200) {
            return data || response.data
        } else {
            // 业务错误处理
            console.error('业务错误:', message)
            messages.add({
                text: message || msg || '请求失败',
                color: 'error',
                timeout: 7000
            }, isMobile.value)
            throw new Error(message || '请求失败')
        }
    },
    error => {
        // 超出2xx范围的状态码都会触发该函数
        console.error('响应错误:', error)

        let errorMessage = '网络异常，请稍后重试'

        if (error.response) {
            // 服务器响应错误
            const { status, data } = error.response

            switch (status) {
                case 400:
                    errorMessage = data?.message || '请求参数错误'
                    break
                case 401:
                    errorMessage = '未授权，请重新登录'
                    // 可以在这里清除token并跳转到登录页
                    localStorage.removeItem('token')
                    window.location.href = '/login'
                    break
                case 403:
                    errorMessage = '禁止访问'
                    break
                case 404:
                    errorMessage = '请求的资源不存在'
                    break
                case 500:
                    errorMessage = '服务器内部错误'
                    break
                default:
                    errorMessage = data?.message || `请求失败 (${status})`
            }
        } else if (error.request) {
            // 请求发出但没有收到响应
            errorMessage = '网络连接失败'
        }

        messages.add({
            text: errorMessage,
            color: 'error',
            timeout: 8000
        }, isMobile.value)

        // 可以在这里显示错误提示
        // ElMessage.error(errorMessage)

        return Promise.reject(new Error(errorMessage))
    }
)

// 封装常用的HTTP方法
export const request = {
    // GET请求
    get(url, params = {}, config = {}) {
        if (localStorage.getItem('token')) {
            config.headers = {
                ...config.headers,
                token: localStorage.getItem('token')
            }
            params.token = localStorage.getItem('token')
            if (!params.tenantId) {
                params.tenantId = localStorage.getItem('tenantId')
            }
        }
        return service({
            method: 'GET',
            url,
            params,
            ...config
        })
    },

    // POST请求
    post(url, data = {}, config = {}) {
        if (localStorage.getItem('token')) {
            config.headers = {
                ...config.headers,
                token: localStorage.getItem('token')
            }
            data.token = localStorage.getItem('token')
            if (!data.tenantId) {
                data.tenantId = localStorage.getItem('tenantId')
            }
        }
        return service({
            method: 'POST',
            url,
            data,
            ...config
        })
    },

    // PUT请求
    put(url, data = {}, config = {}) {
        if (localStorage.getItem('token')) {
            config.headers = {
                ...config.headers,
                token: localStorage.getItem('token')
            }
            data.token = localStorage.getItem('token')
            if (!data.tenantId) {
                data.tenantId = localStorage.getItem('tenantId')
            }
        }
        return service({
            method: 'PUT',
            url,
            data,
            ...config
        })
    },

    // DELETE请求
    delete(url, params = {}, config = {}) {
        if (localStorage.getItem('token')) {
            config.headers = {
                ...config.headers,
                token: localStorage.getItem('token')
            }
            params.token = localStorage.getItem('token')
            if (!params.tenantId) {
                params.tenantId = localStorage.getItem('tenantId')
            }
        }
        return service({
            method: 'DELETE',
            url,
            params,
            ...config
        })
    },

    // PATCH请求
    patch(url, data = {}, config = {}) {
        if (localStorage.getItem('token')) {
            config.headers = {
                ...config.headers,
                token: localStorage.getItem('token')
            }
            data.token = localStorage.getItem('token')
            if (!data.tenantId) {
                data.tenantId = localStorage.getItem('tenantId')
            }
        }
        return service({
            method: 'PATCH',
            url,
            data,
            ...config
        })
    },

    // 文件上传
    upload(url, formData, config = {}) {
        if (localStorage.getItem('token')) {
            config.headers = {
                ...config.headers,
                token: localStorage.getItem('token')
            }
        }
        return service({
            method: 'POST',
            url,
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            ...config
        })
    }
}

// 导出axios实例（如果需要更灵活的使用）
export default service
