// stores/websocket.js
import { defineStore } from 'pinia'
import { useWebSocket } from '@vueuse/core'
import { ref, computed } from 'vue'

export const useWebSocketStore = defineStore('websocket', () => {
    // 状态
    const messages = ref([])
    const onlineUsers = ref(0)
    const latency = ref(0)
    const userId = ref(`User_${Math.random().toString(36).substr(2, 9)}`)
    const pingStartTime = ref(0)

    // WebSocket URL
    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://192.168.124.51:4476'

    // 使用 useWebSocket
    const { status, data, send, open, close } = useWebSocket(wsUrl, {
        immediate: true,
        autoReconnect: {
            retries: 5,
            delay: 1000,
            onFailed() {
                console.error('WebSocket 重连失败')
            }
        },
        heartbeat: {
            message: () => {
                pingStartTime.value = Date.now()
                return JSON.stringify({
                    type: 'ping',
                    id: Date.now(),
                    timestamp: pingStartTime.value
                })
            },
            interval: 30000,
        },
        onConnected: (ws) => {
            console.log('✅ WebSocket 连接成功')
            addSystemMessage('已连接到服务器')
        },
        onDisconnected: (ws, event) => {
            console.log('❌ WebSocket 连接断开')
            addSystemMessage('与服务器断开连接')
        },
        onError: (ws, event) => {
            console.error('⚠️ WebSocket 错误:', event)
        },
        onMessage: (ws, event) => {
            handleMessage(event.data)
        }
    })

    // 处理接收到的消息
    const handleMessage = (rawData) => {
        try {
            const data = JSON.parse(rawData)

            // 处理 pong 消息（计算延迟）
            if (data.type === 'pong') {
                latency.value = Date.now() - pingStartTime.value
                return
            }

            // 处理系统消息
            if (data.type === 'system') {
                addSystemMessage(data.message)
                if (data.onlineUsers !== undefined) {
                    onlineUsers.value = data.onlineUsers
                }
                return
            }

            // 处理普通消息
            if (data.type === 'message') {
                messages.value.push({
                    id: Date.now() + Math.random(),
                    userId: data.userId,
                    content: data.content,
                    timestamp: data.timestamp || Date.now(),
                    isMe: data.userId === userId.value
                })
            }

        } catch (error) {
            console.error('解析消息失败:', error)
        }
    }

    // 添加系统消息
    const addSystemMessage = (content) => {
        messages.value.push({
            id: Date.now() + Math.random(),
            type: 'system',
            content,
            timestamp: Date.now()
        })
    }

    // 发送消息
    const sendMessage = (content) => {
        if (status.value !== 'OPEN') {
            console.warn('WebSocket 未连接')
            return false
        }

        send(JSON.stringify({
            type: 'message',
            userId: userId.value,
            content: content.trim(),
            timestamp: Date.now()
        }))

        return true
    }

    // 清空消息
    const clearMessages = () => {
        messages.value = []
    }

    // 重新连接
    const reconnect = () => {
        close()
        setTimeout(() => {
            open()
        }, 1000)
    }

    // Getters
    const isConnected = computed(() => status.value === 'OPEN')
    const connectionStatus = computed(() => {
        switch(status.value) {
            case 'OPEN': return '已连接'
            case 'CONNECTING': return '连接中'
            case 'CLOSED': return '已断开'
            default: return '未知'
        }
    })

    return {
        // 状态
        messages,
        onlineUsers,
        latency,
        userId,
        status,

        // Getters
        isConnected,
        connectionStatus,

        // Actions
        sendMessage,
        clearMessages,
        reconnect,
        open,
        close
    }
})
