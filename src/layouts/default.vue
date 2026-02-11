<template>
    <v-main>
        <router-view />
    </v-main>
    <AppFooter v-if="!isMobile" />
</template>

<script setup>
//
import { useAppStore } from "@/stores/app.js";
import {storeToRefs} from "pinia";

const appStore = useAppStore();
let { isMobile } = storeToRefs(appStore)
</script>
