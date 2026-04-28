<template>
  <div class="tools">
    <samllHeader></samllHeader>
    <div class="layout">
      <div class="item" v-for="item in toolsdata" :key="item.title">
        <router-link :to="`/tools/tool/${item.id}`">
          <img :src="item.img" alt="">
          {{ item.title }}
        </router-link>
      </div>
    </div>
    <bottom_nav></bottom_nav>
  </div>
</template>
<script lang="ts" setup>
import bottom_nav from '@/common/bottom_nav.vue'
import samllHeader from '@/common/samllHeader.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toolsdata = ref([
  { id: '1', title: '爵', img: '../../img/图片_1_Copy_7@1x.png', path: '/tools/tool/1' },
  { id: '2', title: '登', img: '../../img/图片_1_Copy_1@1x.png', path: '/tools/tool/2' },
  { id: '3', title: '豆', img: '../../img/图片_1_Copy_1@1x.png', path: '/tools/tool/3' },
  { id: '4', title: '铏', img: '../../img/图片_1_Copy_3@1x.png', path: '/tools/tool/4' },
  { id: '5', title: '簠', img: '../../img/图片_1_Copy_4@1x.png', path: '/tools/tool/5' },
  { id: '6', title: '簋', img: '../../img/图片_1_Copy_5@1x.png',path: '/tools/tool/6' }
])
</script>
<style scoped>
.tools {
  width: 100%;
  min-height: 100dvh;
  /* background-color: #951D1D; */
}

.layout {
  padding: 1.5rem;
  width: 100%;
  min-height: 80vh;
  /* background-color: pink; */
  display: grid;
  grid-template-columns: repeat(2, 10.94rem);
  grid-auto-rows: 11.38rem;
  gap: 2rem;
  justify-content: center;
  align-content: center;
  justify-items: center;
  align-items: start;
  box-sizing: border-box;
  margin: 0 auto;
}

.item {
  text-align: center;
  height: 11.38rem;
  width: 10.94rem;
}

.item a {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
}

.item img {
  display: block;
  width: 100%;
  height: auto;
}
</style>
