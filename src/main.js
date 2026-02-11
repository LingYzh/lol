/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */
// css
import 'element-plus/dist/index.css'

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

const app = createApp(App)

registerPlugins(app)

// 开发环境启用 vConsole
if (import.meta.env.MODE === 'development') {
    import('vconsole').then(module => {
        new module.default()
    })
}

app.mount('#app')
