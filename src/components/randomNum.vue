<template>
    <div class="about">
        <v-card
            width="800px"
            class="home"
            elevation="5"
        >
            <v-card-item>
                <v-card-title style="font-size: 45px;margin-bottom: 20px">
                    生成器
                </v-card-title>
                <v-card-text>
                    <v-row align="center">
                        <v-col>
                            <v-text-field
                                v-model="randomFrom"
                                label="随机数范围起"
                                variant="solo-filled"
                            />
                        </v-col>
                        <v-col cols="1">
                            ——
                        </v-col>
                        <v-col>
                            <v-text-field
                                v-model="randomTo"
                                label="随机数范围止"
                                variant="solo-filled"
                            />
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col>
                            <div style="font-size: 45px; font-family: 'Roboto', sans-serif;text-align: center">
                                {{ outNum }}
                            </div>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card-item>
            <v-card-actions style="width: 100%;">
                <div style="width: 100%;">
                    <div style="width: 75px;">
                        <v-checkbox
                            v-model="intNum"
                            color="#e00"
                            label="整数"
                            hide-details
                        />
                    </div>
                    <v-btn
                        style="justify-items: end"
                        variant="tonal"
                        color="#6cf"
                        @click="genRadomNum"
                    >
                        整点随机数
                    </v-btn>
                </div>
            </v-card-actions>
        </v-card>
    </div>
</template>
<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'AboutView',
    components: {

    },
    data() {
        return {
            outNum: 0,
            randomFrom: 0,
            randomTo: 0,
            intNum: true,
        }
    },
    computed: {

    },
    watch: {

    },
    methods: {
        genRadomNum() {
            const minCeiled = Math.ceil(this.randomFrom);
            const maxFloored = Math.floor(this.randomTo);
            this.outNum = Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);

        },
    }
});

</script>

<script lang="ts" setup>

</script>

<style lang="scss" scoped>
.about {
    width: 100%;
    padding: 50px 50px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    .home {

    }
}

</style>
