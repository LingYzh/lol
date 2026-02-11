import { createApp } from 'vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'

let dialogInstance = null
let dialogApp = null
let vuetifyInstance = null

const createDialogInstance = () => {
    if (dialogInstance) {
        return dialogInstance
    }

    // 创建挂载点
    const mountNode = document.createElement('div')
    document.body.appendChild(mountNode)

    // 创建应用实例
    dialogApp = createApp(ConfirmDialog)

    // 使用传入的 Vuetify 实例
    if (vuetifyInstance) {
        dialogApp.use(vuetifyInstance)
    }

    // 挂载组件
    const vm = dialogApp.mount(mountNode)

    dialogInstance = vm
    return dialogInstance
}

const confirmDialog = {
    /**
     * 初始化，传入主应用的 Vuetify 实例
     * @param {Object} vuetify Vuetify 实例
     */
    install(vuetify) {
        vuetifyInstance = vuetify
    },

    /**
     * 显示确认弹窗
     * @param {Object} options 配置选项
     * @param {string} options.title 标题
     * @param {string} options.text 内容文本
     * @param {string} options.confirmText 确认按钮文本
     * @param {string} options.cancelText 取消按钮文本
     * @returns {Promise<boolean>} 返回Promise，确认返回true，取消返回false
     */
    show(options = {}) {
        const instance = createDialogInstance()
        return instance.show(options)
    },

    hide() {
        if (dialogInstance) {
            dialogInstance.hide()
        }
    },

    destroy() {
        if (dialogApp) {
            dialogApp.unmount()
            dialogApp = null
            dialogInstance = null

            const mountNodes = document.querySelectorAll('body > div')
            mountNodes.forEach(node => {
                if (node.children.length === 1 && node.children[0].classList.contains('v-overlay')) {
                    document.body.removeChild(node)
                }
            })
        }
    }
}

export default confirmDialog
