<template>
    <el-scrollbar :style="`height: calc(100dvh - ${isMobile ? '64' : '104'}px)`">
        <div class="container">
            <v-fade-transition mode="out-in">
                <welcome v-if="listValue === 0" @join="join($event)"></welcome>
                <search v-if="listValue === 1" @dismiss="dismiss($event)" @new-team="newTeam($event)"></search>
                <ws v-if="listValue === 2" @send-message="sendMessage($event)"></ws>
            </v-fade-transition>
        </div>
    </el-scrollbar>
</template>

<script setup>
import search from "@/pages/search/search.vue";
import { useAppStore } from "@/stores/app.js";
import { storeToRefs } from "pinia";
import Ws from "@/pages/ws/ws.vue";
import { onMounted, ref } from 'vue'
import { useWebSocket } from '@vueuse/core'
import Welcome from "@/pages/welcome/welcome.vue";
import {useMessagesStore} from "@/stores/messages.js";
import { useTheme, useDisplay } from "vuetify";

const theme = useTheme();

const messages = useMessagesStore()
const appStore = useAppStore();
let { user, listValue, webSocket, isMobile, allList, captainList, teamMemberList, teamList } = storeToRefs(appStore)

// 显示连接状态
const statusText = computed(() => {
    switch(status.value) {
        case 'OPEN': {
            return '✅ 已连接'
        }
        case 'CONNECTING': {
            return '🔄 连接中'
        }
        case 'CLOSED': {
            return '❌ 已断开'
        }
        default: {
            return status.value
        }
    }
})

const { status, data, send, open, close } = useWebSocket('ws://192.168.124.51:4476', {
    autoReconnect: true,  // 自动重连
    heartbeat: {
        message: () => {
            let pingId = Date.now()
            return JSON.stringify({
                pingId,
                text: 'ping',
                type: 'ping'
            })
        },
        interval: 10000,    // 心跳间隔
    },
    onConnected: (ws) => {
        console.log('连接成功: ' , status.value) // 输出连接状态
        webSocket.value.webSocketStatus = status.value
    },
    onMessage: (ws, event) => {
        // console.log('收到消息:', event.data)
        try {
            const message = JSON.parse(event.data)
            console.log('消息内容:', message)
            console.log('消息类型:', message.type)
            switch (message.type) {
                case 'pong': {
                    handlePong(message);
                    break;
                }
                case 'echo': {
                    // 处理 echo 响应
                    if (message.type === 'echo' && message.data) {
                        webSocket.value.messages.push(message.data)
                    }
                    break;
                }
                case 'join': {
                    handleJoin(message)
                    break;
                }
                case 'user': {
                    // 处理 user 响应
                    if (message.type === 'user') {
                        let res = message
                        console.log('用户列表:', res)
                        captainList.value = []
                        teamMemberList.value = []
                        res.userList.forEach(item => {
                            if (item.userData.data.type === 'captain') {
                                captainList.value.push(item)
                            }else {
                                teamMemberList.value.push(item)
                            }
                            if (item.ws === user.value.ws) {
                                console.log(item, user.value)
                                user.value = JSON.parse(JSON.stringify(item))
                            }
                        })
                        allList.value = res.userList
                        teamList.value = res.teamList
                    }
                    break;
                }

                case 'msg': {
                    handleMsg(message)
                    break;
                }
                default: {
                    // 处理其他消息
                    webSocket.value.messages.push(message)
                }
            }

        } catch (error) {
            messages.add({
                text: '解析消息失败',
                color: 'error',
                duration: 5000
            }, isMobile.value)
            console.error('解析消息失败:', error)
        }

    },
    onError: (ws, event) => {
        console.log('错误:', event)
    },
    onDisconnected: (ws) => {
        webSocket.value.webSocketStatus = status.value
        console.log('连接断开: ', status.value) // 输出连接状态
    }
})

onMounted(() => {
    sendPing()
})
// 发送Ping
const sendPing = () => {
    let pingId = Date.now()
    send(JSON.stringify({
        pingId,
        text: 'ping',
        type: 'ping'
    }))
}

function sendMessage(msg) {
    console.log('发送消息:', msg)
    send(JSON.stringify({
        message: msg,
        type: 'echo'
    }))
}

function handlePong(message) {   // 处理 pong 响应

    if (message.type === 'pong' && message.timestamp) {
        const sendTime = message.pingId
        if (sendTime) {
            webSocket.value.latency = Date.now() - sendTime
            console.log(`延迟: ${webSocket.value.latency}ms`)
        }
    }
}

function handleMsg(message) {  // 处理 msg 响应
    if (message.type === 'msg' && message.data) {
        webSocket.value.messages.push(message.data)
        messages.add({
            text: message.data.text,
            color: message.data.color,
            duration: 5000
        }, isMobile.value)
    }
}

function join(item) {
    console.log('加入:', item)
    user.value = item
    send(JSON.stringify({
        message: item,
        type: 'join'
    }))
}
function handleJoin(message) {
    // 处理 join 响应
    console.log('加入响应:', message)
    if (message.type === 'join' && message.data) {
        let res = message.data
        webSocket.value.messages.push(res)

        if (res.code === 0) {
            user.value = res.userInfo
            messages.add({
                text: res.msg,
                color: 'success',
                duration: 5000
            }, isMobile.value)
            listValue.value = 1
        }else {
            messages.add({
                text: res.msg,
                color: 'error',
                duration: 5000
            }, isMobile.value)
        }
    }
}

function dismiss(item) {
    console.log('解散:', item)
    send(JSON.stringify({
        message: item,
        type: 'dismiss'
    }))
}

function newTeam(teamName) {
    console.log('创建新团队')
    send(JSON.stringify({
        message: teamName,
        type: 'newTeam'
    }))
}
</script>

<style lang="scss" scoped>
.container {
    width: 100vw;
    height: 100%;
    max-width: 1300px;

    margin: 0 auto;
    padding: 1rem;
}
</style>
