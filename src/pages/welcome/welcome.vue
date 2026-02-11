<template>
    <div :class="isMobile ? 'contain_m':'d-flex align-center justify-center contain'">
        <v-hover v-for="(i, index) in cards" :key="index" v-slot="{ isHovering, props }">
            <v-card @click="select(i)" style="margin-bottom: 1rem;" class="mx-auto" min-width="40%"
                    v-bind="props">
                <v-img :aspect-ratio="16/9" :src="i.img" cover style="user-select: none;">
                    <v-expand-transition>
                        <div v-if="isHovering || i.selected"
                            class="d-flex bg-orange-darken-2 v-card--reveal text-h2 cursor-pointer"
                            style="height: 100%;">
                            {{ i.title }}
                        </div>
                    </v-expand-transition>
                </v-img>

                <v-card-text class="pt-6" style="user-select: none;">
                    <h3 class="text-h4 font-weight-light text-orange mb-2">
                        {{ i.title }}
                    </h3>

                    <div class="font-weight-light text-h6 mb-2">
                        {{ i.desc }}<br>
                    </div>
                </v-card-text>
                <v-expand-transition @click.stop>
                    <div v-if="i.selected">
                        <v-card-text>
                            <v-form ref="joinForm">
                                <v-row>
                                    <v-col :cols="isMobile? '12':'6'">
                                        <v-text-field density="comfortable" :rules="rules" v-model="i.name" label="请输入你的名字"></v-text-field>
                                    </v-col>
                                    <v-col :cols="isMobile? '12':'6'">
                                        <v-select :rules="rules" density="comfortable" label="段位" :items="ranks || []" v-model="i.rank" clearable chips>
                                            <template v-slot:chip="{ item }">
                                                <v-chip :color="item.raw.color">{{ item.title }}</v-chip>
                                            </template>
                                            <template v-slot:item="{ props: itemProps, item }">
                                                <v-list-item v-bind="itemProps" title="">
                                                    <v-chip :color="item.raw.color">{{ item.title }}</v-chip>
                                                </v-list-item>
                                            </template>
                                        </v-select>
                                    </v-col>
                                </v-row>
                                <v-row v-if="i.type === 'captain'">
                                    <v-col cols="12">
                                        <v-text-field density="comfortable" :rules="rules" v-model="i.team" label="请输入你的队名"></v-text-field>
                                    </v-col>
                                </v-row>
                            </v-form>
                            <v-btn variant="tonal" block color="orange-darken-2" @click="join(i)" :disabled="!i.name || !i.rank || (!i.team && i.type === 'captain')">
                                加入
                            </v-btn>
                        </v-card-text>
                    </div>

                </v-expand-transition>
            </v-card>
        </v-hover>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAppStore } from "@/stores/app.js";
import { storeToRefs } from "pinia";

const joinEmits = defineEmits(['join'])

const appStore = useAppStore();
let { ranks, isMobile, user } = storeToRefs(appStore)

const rules = [
    v => !!v || '不能为空',
]

const joinForm = ref(null)

const cards = ref([
    {
        type: 'captain',
        title: '我是队长',
        img: '/captain.png',
        desc: '作为队长抽选队员, 组建一支队伍',
        selected: false,
        name: null,
        rank: null,
        team: null,
    },
    {
        type: 'teamMember',
        title: '我是队员',
        img: '/teamMember.png',
        desc: '作为队员被选入队伍',
        selected: false,
        name: null,
        rank: null,
    },
])

function select(item) {
    item.selected = !item.selected
    cards.value.forEach((i) => {
        if (item !== i) {
            i.selected = false
        }
    })
}

function join(item) {
    let info = {
        id: Math.random().toString(36).substring(7),
        data: {
            name: item.name,
            rank: item.rank,
            type: item.type,
            team: item.team,
        }
    };
    // console.log(info, user)
    // user.value = info;
    console.log(info, user)
    joinEmits('join', info)
}
</script>

<style scoped lang="scss">
.contain {
    min-height: calc(100dvh - 104px - 2rem);
}
.contain_m {
    min-height: calc(100dvh - 64px - 2rem);
}

.v-card--reveal {
    align-items: center;
    bottom: 0;
    justify-content: center;
    opacity: .9;
    position: absolute;
    width: 100%;
}
</style>
