import confirmDialog from '@/utils/confirmDialog'

export default {
    install(app) {
        // 全局属性
        app.config.globalProperties.$confirm = confirmDialog.show

        // provide/inject 方式
        app.provide('$confirm', confirmDialog.show)

        // 全局方法
        app.config.globalProperties.$confirmDialog = confirmDialog
    }
}
