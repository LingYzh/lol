<template>
    <div class="todo">
        <v-card width="800px" class="td" elevation="5">
            <v-card-item>
                <v-card-title style="font-size: 45px;margin-bottom: 20px">
                    TODO
                </v-card-title>
                <v-card-text>
                    <v-text-field label="新todo" v-model="newTodo" @keydown.enter="Add" hide-details clearable>
                        <template v-slot:append>
                            <v-btn size="large" color="warning" @click="Add" :disabled="!newTodo">+</v-btn>
                        </template>
                    </v-text-field>
                </v-card-text>
                <v-tabs v-model="filter" color="#e00">
                    <v-tab value="all">ALL</v-tab>
                    <v-tab value="unfinished">未完成</v-tab>
                    <v-tab value="finished">已完成</v-tab>
                </v-tabs>
                <v-card-text>
                    <v-data-table :headers="headers" :items="filteredTodos" :sort-by="sorter">
                        <template v-slot:item.date="{ item }">
                            <div class="d-flex ga-2 justify-center">
                                {{ new Date(item.date).toLocaleDateString() }}
                            </div>
                        </template>
                        <template v-slot:item.actions="{ item }">
                            <div class="d-flex ga-2 justify-end">
                                <v-checkbox color="#e00" v-model="item.isFinished" hide-details>
                                    <template v-slot:label>
                                        <div v-if="item.isFinished">已完成</div>
                                        <div v-else>未完成</div>
                                    </template>
                                </v-checkbox>
                            </div>
                        </template>
                    </v-data-table>
                </v-card-text>
            </v-card-item>
            <v-card-actions>

            </v-card-actions>
        </v-card>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodo } from '@/stores/todo'
import { storeToRefs } from "pinia";
const todor = useTodo()
const { filter, filteredTodos } = storeToRefs(todor)

const headers = [
    { title: '事件', key: 'text', align: 'center', sortable: false },
    { title: '添加时间', key: 'date', align: 'center', sortable: true, width: 150 },
    { title: '状态', key: 'actions', align: 'center', sortable: false,  width: '121px' },
]

const newTodo = ref('')

const sorter = ref([{ date: 'desc' }])

function Add() {
    let txt = eval(JSON.stringify(JSON.parse(JSON.stringify(newTodo.value))))
    console.log(txt)
    todor.addTodo(txt)
}


</script>

<style scoped lang="scss">
.todo {
    width: 100%;
    padding: 50px 50px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
}
</style>
