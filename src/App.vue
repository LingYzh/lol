<template>
    <v-app>
        <v-app-bar :elevation="2">
            <template #prepend>
                <v-app-bar-nav-icon @click="drawerOpen = !drawerOpen"/>
            </template>

            <v-app-bar-title>{{ itemsTitle }}</v-app-bar-title>

            <template #append>
                <v-locale-provider></v-locale-provider>
                <v-switch
                    :model-value="true"
                    inset
                    color="primary"
                    label="on"
                    hide-details
                    @change="toggleTheme"
                >
                    <template #label>
                        <v-icon
                            v-if="!themeFlag"
                            icon="mdi-weather-night"
                        />

                        <v-icon
                            v-if="themeFlag"
                            icon="mdi-white-balance-sunny"
                        />
                    </template>
                </v-switch>
            </template>
        </v-app-bar>

        <v-navigation-drawer
            v-model="drawerOpen"
            :location="mobile ? 'bottom' : undefined"
            temporary>
            <v-list>
                <v-list-item v-for="item in items"
                             :active="item.value === listValue"
                             @click="toggleDrawer(item)"
                             :title="item.title">
                </v-list-item>
            </v-list>
            <template v-slot:append>
                <div class="w-100 d-flex justify-center align-center">
                    <v-icon :color="connectionQuality" style="font-size: 17px">mdi-signal</v-icon>
                    <span>{{ webSocket.latency }}ms</span>
                </div>
            </template>
        </v-navigation-drawer>

        <routerView></routerView>

        <v-snackbar-queue v-model="messages.queue" :timeout="3000" closable close-text="×" location="top"></v-snackbar-queue>
    </v-app>
</template>

<script setup>
import { useTheme, useDisplay } from "vuetify";
import {onMounted, ref} from 'vue';
import { useAppStore } from "@/stores/app.js";
import { useMessagesStore } from "@/stores/messages.js";
import { storeToRefs } from "pinia";
import { useWebSocket } from '@vueuse/core'

const appStore = useAppStore();
const messages = useMessagesStore();
let { drawerOpen, listValue, isMobile, webSocket, themeFlag } = storeToRefs(appStore)

const theme = useTheme();
const { mobile } = useDisplay();

const itemsTitle = computed(() => {
    return items[listValue.value].title
})
const connectionQuality = computed(() => {
    switch (webSocket.value.webSocketStatus) {
        case 'OPEN': {
            if (webSocket.value.latency > 300) {
                return 'error'
            }else if (webSocket.value.latency > 100) {
                return 'warning'
            }else {
                return 'success'
            }
        }
        default: {
            return 'info'
        }
    }
})

const items = [
    {
        title: '欢迎',
        value: 0,
    },
    {
        title: '列表',
        value: 1,
    },
    {
        title: 'ws',
        value: 2,
    },
]

onMounted(() => {
    isMobile.value = mobile.value
})

watch(
    () => mobile.value,
    (newValue) => {
        isMobile.value = newValue
    }
)

function toggleDrawer(item) {
    listValue.value = item.value
    setTimeout(() => {
        drawerOpen.value = !drawerOpen.value
    }, 100)
}

function toggleTheme() {
    themeFlag.value = !themeFlag.value
    theme.change(themeFlag.value ? 'light' : 'dark')
}

</script>

<style lang="scss">
html {
    overflow: hidden;
}
</style>
