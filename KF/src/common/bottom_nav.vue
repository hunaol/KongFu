<template>
  <div class="bottom_nav">
    <div v-for="item in path" :key="item.name" @click="changePath(item.path)"
      :class="{ 'active': item.path === route.path }">
      <img :src="item.img" alt="">
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import router from '@/router'

const route = useRoute()
const changePath = (path: string) => {
  router.push(path)
}
const path = [{
  title: '首页',
  name: 'home',
  path: '/home',
  img: '../../img/群组_15@1x.png'
},
{
  title: '祭器大典',
  name: 'Jisi',
  path: '/Jisi',
  img: '../../img/群组_14@1x.png'
},
{
  title: '云祭祀',
  name: 'cloud',
  path: '/cloud',
  img: '../../img/群组_13@1x.png'
},
{
  title: '祭器图解',
  name: 'tools',
  path: '/tools',
  img: '../../img/群组_14@1x.png'
},
{
  title: '互动问答',
  name: 'eachother',
  path: '/eachother',
  img: '../../img/群组_10@1x.png'
},
{
  title: '个人中心',
  name: 'personal',
  path: '/personal',
  img: '../../img/群组_11@1x.png'
}
]
</script>
<style scoped>
.bottom_nav {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  background-color: #fff;
  height: var(--bottom-nav-height);
  width: min(100vw, var(--app-max-width));
  padding-bottom: env(safe-area-inset-bottom);
}

/* 底部导航栏样式 */
.bottom_nav div {
  text-align: center;
}

.bottom_nav div.active {
  /* box-shadow: 0 0 10px rgb(255, 255, 255); */
  transform: scale(1.1);
  transition: all 0.3s ease-in-out;
}
</style>
