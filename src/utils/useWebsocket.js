import { ref, onUnmounted } from 'vue'
import {reject} from "eslint-plugin-promise/rules/lib/promise-statics.js";

export function useWebSocket(url) {
    const ws = ref(null)
    const messages = ref([])
    const isConnected = ref(false)

    const connect = () => {
        ws.value = new WebSocket(url)

        ws.value.onopen = () => {
            isConnected.value = true
            console.log('连接成功')
            return new Promise(resolve => {
                resolve()
            })
        }

        ws.value.onmessage = (event) => {
            messages.value.push(event.data)
            return new Promise(resolve => {
                resolve(event.data)
            })
        }

        ws.value.onerror = (error) => {
            console.error('连接错误:', error)
            return new Promise(reject => {
                reject(error)
            })
        }

        ws.value.onclose = () => {
            isConnected.value = false
            console.log('连接关闭')
            return new Promise(reject => {
                reject()
            })
        }
    }

    const send = (data) => {
        if (ws.value?.readyState === WebSocket.OPEN) {
            ws.value.send(data)
        }
    }

    const close = () => {
        ws.value?.close()
    }

    onUnmounted(() => {
        close()
    })

    return {
        messages,
        isConnected,
        connect,
        send,
        close
    }
}
