import { defineStore } from "pinia";
import { ref } from 'vue'
import { ElNotification } from "element-plus";


export const useMessagesStore = defineStore('messages', () => {
    const queue = ref([])
    function add (message, mobile) {

        if (mobile) {
            queue.value.push(message)
        }else {
            ElNotification({
                title: '提示',
                message: message.text,
                type: message.color || 'success',
                duration: message.timeout || 3000,
                offset: 80,
            })
        }
    }

    return { queue, add }
})
