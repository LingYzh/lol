/**
 * plugins/index.js
 *
 * Automatically included in `./src/main.js`
 */

// Plugins
import vuetify from './vuetify'
import ElementPlus from  'element-plus'
import pinia from '@/stores'
import router from '@/router'
import confirmDialog from "@/utils/confirmDialog.js";

export function registerPlugins (app) {
    app
        .use(pinia)
        .use(vuetify)
        .use(router)
        .use(ElementPlus, {zIndex: 3000})

    // 初始化 confirmDialog，传入 vuetify 实例
    confirmDialog.install(vuetify)
}
