<template>
  <div class="header">
    <div class="back" @click="enterHome">&lt;</div>
    <h1>{{ title }}</h1>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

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
  title: '互动问答',
  name: 'eachother',
  path: '/eachother',
  img: '../../img/群组_10@1x.png'
},
{
  title: '祭器图解',
  name: 'tools',
  path: '/tools',
  img: '../../img/群组_14@1x.png'
},
{
  title: '个人中心',
  name: 'personal',
  path: '/personal',
  img: '../../img/群组_11@1x.png'
}
]

const getTitleByRouteName = (name: string) => {
  const routeItem = path.find(item => item.name === name)
  return routeItem ? routeItem.title : '  '
}

const title = computed(() => {
  return getTitleByRouteName(route.name as string)
})

const enterHome = () => {
  router.push('/home')
 
}
</script>
<style scoped>
.header {
  height: 7.06rem;
  width: 100%;
  background-color: #951D1D;
  display: flex;
  justify-content: center;
  position: relative;
}

.header .back {
  position: absolute;
  left: 0.94rem;
  top: 4rem;
  width: 1.5rem;
  height: 1.5rem;
  font-size: 1.75rem;
  color: rgba(255, 255, 255, 1);
}

.header h1 {
  margin-top: 3.56rem;
  display: inline-block;
  width: 10.19rem;
  height: 3.19rem;
  line-height: 3.19rem;
  color: rgba(255, 255, 255, 1);
  font-size: 1.75rem;
  text-align: center;
  font-family: SourceHanSansSC-regular;
  font-weight: normal;
}
</style>
