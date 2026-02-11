<template>
    <div>
        <v-card class="card">
            <v-card-title>
                <v-icon>mdi-magnify</v-icon>
                搜索
            </v-card-title>
            <v-card-text>
                <v-row>
                    <v-col :cols="mobile? '12':'6'">
                        <v-text-field density="comfortable" hide-details label="关键字搜索" v-model="searchParams.name" clearable/>
                    </v-col>
                    <v-col :cols="mobile? '12':'6'">
                        <v-select density="comfortable" :items="ranks" label="段位筛选" v-model="searchParams.rank" clearable multiple chips>
                            <template v-slot:item="{ props: itemProps, item }">
                                <v-list-item v-bind="itemProps" title="">
                                    <v-chip :color="item.raw.color">{{ item.title }}</v-chip>
                                </v-list-item>
                            </template>
                            <template v-slot:chip="{ item }">
                                <v-chip :color="item.raw.color">{{ item.title }}</v-chip>
                            </template>
                        </v-select>
                    </v-col>
                </v-row>
            </v-card-text>
            <v-card-text>
                <v-data-table :mobile="mobile" :headers="user.data?.type === 'captain' ? header : memberHeader" :items="list" :search="searchParams.name"
                              items-per-page-text="每页数据" no-data-text="无数据" v-model:page="page">
                    <template v-slot:item.name="{ item }">
                        {{ item.data.name }}
                    </template>
                    <template v-slot:item.team="{ item }">
                        <div v-if="item.data.team">
                            <v-chip v-if="item.data.type === 'captain'" color="yellow-darken-3" label>{{ item.data.team }} 🚩</v-chip>
                            <v-chip v-else color="primary" label>{{ item.data.team }}</v-chip>
                        </div>
                        <v-chip v-else label>未加入</v-chip>
                    </template>
                    <template v-slot:item.rankName="{ item }">
                        <v-chip :color="item.data.color">{{ item.data.rankName }}</v-chip>
                    </template>
                    <template v-slot:item.action="{ item }">
                        <v-chip size="small" v-if="item.data.type === 'captain'" color="red" label>队长</v-chip>
                        <v-btn v-else :disabled="item.data.team" variant="tonal" size="small" color="primary" @click="pick(item)" prepend-icon="mdi-download">
                            选取
                        </v-btn>
                    </template>

                    <template v-slot:bottom>
                        <div class="text-center pt-2" v-if="list.length > 10">
                            <v-pagination
                                v-model="page"
                                :length="pageCount"
                            ></v-pagination>
                        </div>
                    </template>
                </v-data-table>
            </v-card-text>
<!--            <v-card-actions style="width: 100%;justify-content: right">-->
<!--                <v-btn variant="tonal" :block="mobile" color="primary" @click="search" prepend-icon="mdi-magnify">-->
<!--                    search-->
<!--                </v-btn>-->
<!--            </v-card-actions>-->
        </v-card>

        <div class="w-100 d-flex justify-space-between flex-wrap">
            <v-card class="card" v-for="item in teamList" :width="mobile ? '100%':'49%'">
                <v-card-title class="d-flex align-center">
                    <v-icon style="font-size: 25px;margin-right: 1rem">mdi-account-group</v-icon>
                    {{ item.teamName }}
                </v-card-title>
                <v-data-table :mobile="mobile" :headers="(user.data?.type === 'captain' && user.data?.team === item.teamName) ? teamHeader : teamMemberHeader" :items="item.teamMember"
                              items-per-page-text="每页数据" no-data-text="无数据">
                    <template v-slot:item.name="{ item }">
                        {{ item.data.data.name }}
                    </template>
                    <template v-slot:item.team="{ item }">
                        <v-chip v-if="item.data.data.type === 'captain'" color="yellow-darken-3" label>队长</v-chip>
                        <v-chip v-else color="primary" label>队员</v-chip>
                    </template>
                    <template v-slot:item.rankName="{ item }">
                        <v-chip :color="item.data.data.color">{{ item.data.data.rankName }}</v-chip>
                    </template>
                    <template v-slot:item.action="{ item }">
                        <v-btn v-if="user.data.type === 'captain'" variant="tonal" size="small" color="red" @click="dismiss(item)" prepend-icon="mdi-alert-outline">解散</v-btn>
                        <v-btn v-else variant="tonal" size="small" color="warning" @click="kick(item)" prepend-icon="mdi-upload">
                            踢出
                        </v-btn>
                    </template>

                    <template v-slot:bottom></template>
                </v-data-table>
            </v-card>

            <div class="flex-1-0" v-if="teamList.length < 2">
                <v-empty-state class="w-100" icon="mdi-account-group">
                    <template v-slot:title>
                        还没有足够队伍
                    </template>
                    <template v-slot:actions>
                        <v-dialog max-width="500px">
                            <template v-slot:activator="{ props: activatorProps }">
                                <v-btn v-bind="activatorProps" variant="tonal" color="primary"
                                       v-if="user.userData.data.type !== 'captain'">
                                    创建队伍
                                </v-btn>
                            </template>
                            <template v-slot:default="{ isActive }">
                                <v-card>
                                    <v-card-title>创建队伍</v-card-title>
                                    <v-card-text class="pa-4">
                                        <v-text-field density="compact" label="队伍名称" v-model="newTeamName"></v-text-field>

                                        <div class="d-flex w-100 justify-end">
                                            <v-btn variant="text" color="red" @click="isActive.value = false">取消</v-btn>
                                            <v-btn variant="tonal" color="warning" @click="newTeam(isActive)">成为队长</v-btn>
                                        </div>
                                    </v-card-text>
                                </v-card>
                            </template>
                        </v-dialog>
                    </template>
                </v-empty-state>
            </div>
        </div>
    </div>
</template>

<script setup>
import {useDisplay} from "vuetify/framework";
import {ref, onMounted} from "vue";
import {ElNotification} from "element-plus";
import {storeToRefs} from "pinia";
import {useAppStore} from "@/stores/app.js";
import {useMessagesStore} from "@/stores/messages.js";
import ConfirmDialog from "@/utils/confirmDialog.js";

const emit = defineEmits(['pick', 'dismiss', 'kick', 'newTeam'])

const messages = useMessagesStore();
const appStore = useAppStore();
let { ranks, allList, teamList, user } = storeToRefs(appStore)

const { mobile } = useDisplay();

const pageCount = computed(() => {
    return Math.ceil(list.value.length / 10)
})

const list = computed(() => {
    if (!searchParams.rank || searchParams.rank.length === 0) {
        return allList.value.map(item => item.data)
    }

    return allList.value
        .filter(item => searchParams.rank.includes(item.data.rank))
        .map(item => item.data)
})

const searchParams = reactive({
    rank: null,
    name: null,
})

const page = ref(1)
const header = ref([
    {
        title: '名称',
        value: 'name',
        align: 'center',
        width: '33%',
    },
    {
        title: '队伍',
        value: 'team',
        align: 'center',
        width: '33%',
    },
    {
        title: '段位',
        value: 'rankName',
        align: 'center',
        sortable: true,
    },
    {
        title: '操作',
        value: 'action',
        align: 'center',
        width: '23%',
    },
])
const teamHeader = ref([
    {
        title: '名称',
        value: 'name',
        align: 'center',
        width: '33%',
    },
    {
        title: '身份',
        value: 'team',
        align: 'center',
        width: '33%',
    },
    {
        title: '段位',
        value: 'rankName',
        align: 'center',
        sortable: true,
    },
    {
        title: '操作',
        value: 'action',
        align: 'center',
        width: '23%',
    },
])
const memberHeader = ref([
    {
        title: '名称',
        value: 'name',
        align: 'center',
        width: '33%',
    },
    {
        title: '队伍',
        value: 'team',
        align: 'center',
        width: '33%',
    },
    {
        title: '段位',
        value: 'rankName',
        align: 'center',
        sortable: true,
    },
])
const teamMemberHeader = ref([
    {
        title: '名称',
        value: 'name',
        align: 'center',
        width: '33%',
    },
    {
        title: '身份',
        value: 'team',
        align: 'center',
        width: '33%',
    },
    {
        title: '段位',
        value: 'rankName',
        align: 'center',
        sortable: true,
    },
])
const newTeamName = ref(null)

const p = ref([])

onMounted(() => {
    search()
})

function search() {
    let data = {
        name: searchParams.name,
        rank: JSON.stringify(searchParams.rank),
    }
    $api.user.getAllUser(data).then(res => {
        p.value = res
        console.log(res)
    }).catch(err => {
        ElNotification({
            title: '提示',
            message: err.message,
            type: 'error',
            duration: 7000,
            offset: 80,
        })
    })
}

function pick(item) {

}
function kick(item) {

}
function dismiss(item) {
    ConfirmDialog.show({
        title: '提示',
        text: '确定解散队伍?',
        confirmText: '确定',
        cancelText: '取消',
    }).then(() => {
        emit('dismiss', item)
        ConfirmDialog.hide()
    })
}

function newTeam(isActive) {
    if (!user.value.ws) {
        messages.add({
            text: '你还未参加比赛',
            color: 'warning',
            duration: 3000,
        }, mobile.value)
    } else if(user.value.userData.data.team) {
        messages.add({
            text: '已经加入了一个队伍',
            color: 'warning',
            duration: 3000,
        }, mobile.value)
    }else {
        emit('newTeam', newTeamName.value)
        newTeamName.value = null
        isActive.value = false
    }
}
</script>

<style scoped lang="scss">
.card {
    margin-bottom: 1rem;
}
</style>
