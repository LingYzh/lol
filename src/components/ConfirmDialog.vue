<template>
    <v-overlay absolute :model-value="visible" no-click-animation persistent @update:model-value="handleOverlayClose">
        <v-card class="dialog" elevation="3" style="margin: 0 auto">
            <v-card-title>{{ title }}</v-card-title>
            <v-card-text v-html="text"></v-card-text>
            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="grey" variant="text" @click="handleCancel" v-if="showCancel">
                    {{ cancelText }}
                </v-btn>
                <v-btn color="primary" variant="text" @click="handleConfirm" v-if="showConfirm">
                    {{ confirmText }}
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-overlay>
</template>

<script setup>
import { ref } from "vue";

const visible = ref(false)
const title = ref('提示')
const text = ref('确定要执行此操作吗？')
const confirmText = ref('确定')
const cancelText = ref('取消')
const showCancel = ref(true)
const showConfirm = ref(true)

let resolvePromise = null
let rejectPromise = null

const show = (options = {}) => {
    title.value = options.title || '提示'
    text.value = options.text || '确定要执行此操作吗？'
    confirmText.value = options.confirmText || '确定'
    cancelText.value = options.cancelText || '取消'
    showCancel.value = options.showCancel !== false
    showConfirm.value = options.showConfirm !== false
    visible.value = true

    return new Promise((resolve, reject) => {
        resolvePromise = resolve
        rejectPromise = reject
    })
}

const hide = () => {
    visible.value = false
}

const handleConfirm = () => {
    // visible.value = false
    if (resolvePromise) {
        resolvePromise(true)
        resolvePromise = null
        rejectPromise = null
    }
}

const handleCancel = () => {
    visible.value = false
    if (rejectPromise) {
        rejectPromise(false)
        resolvePromise = null
        rejectPromise = null
    }
}

const handleOverlayClose = (value) => {
    if (!value) {
        handleCancel()
    }
}

defineExpose({
    show,
    hide
})
</script>

<style scoped lang="scss">
.dialog {
    width: 350px;
    position: absolute;
    top: calc(50vh - 150px);
    left: calc(50vw - 175px);
}
</style>
