<template>
    <div>
        <v-switch color="#e00" v-model="switchValue"></v-switch>
        <div>{{ statusText }}</div>
        <div>Ping: {{ webSocket.latency }}ms</div>

        <v-text-field v-model="message">
            <template #append>
                <v-btn @click="sendMessage">发送</v-btn>
            </template>
        </v-text-field>

        <v-chip v-for="(item,index) in webSocket.messages" :key="index">{{ item }}</v-chip>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import {storeToRefs} from "pinia";
import { useAppStore } from "@/stores/app.js";
const appStore = useAppStore();
let { webSocket } = storeToRefs(appStore)

const send = defineEmits(['sendMessage'])

const switchValue = computed(() => {
    return webSocket.value.webSocketStatus === 'OPEN'
})
// 显示连接状态
const statusText = computed(() => {
    switch(webSocket.value.webSocketStatus) {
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
            return webSocket.value.webSocketStatus
        }
    }
})

const message = ref('')

function sendMessage() {
     send('sendMessage', message.value)
}

</script>

<style scoped lang="scss">

</style>
