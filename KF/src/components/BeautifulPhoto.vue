<template>
  <div class="bep">
    <div class="nav"></div>
    <div class="header">
      <h1>精美图集</h1>
      <div class="arrow" @click="goBack">&lt;</div>
    </div>
    <div class="selection_img">
      <div class="item">
        <img :src="imgUrl" :alt="path">
      </div>
      <h2>2025年国际孔子文化节</h2>
      <div class="item">
        <img src="../../img/轮播图_1_Copy_2@1x.png" alt="">
      </div>
      <h2>2024年国际孔子文化节</h2>
      <div class="item">
        <img src="../../img/轮播图_1_Copy_3@1x.png" alt="">
      </div>
      <h2>2023年国际孔子文化节</h2>
    </div>
    <bottom_nav></bottom_nav>
  </div>
</template>
<script lang="ts" setup>
import bottom_nav from '@/common/bottom_nav.vue'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()

const goBack = () => {
  router.back()
}
const phdata = [{
  img: '../../img/轮播图_1_Copy_1@1x.png',
  title: '2025年国际孔子文化节',
  id: '1'
},
{
  img: '../../img/轮播图_1_Copy_2@1x.png',
  title: '2024年国际孔子文化节',
  id: '2'
}
]
const imgUrl = ref('../../img/轮播图_1_Copy_1@1x.png')
const path = ref('')
let num = 1
const timeId = setInterval(() => {
  num++
  if (num > phdata.length) {
    num = 1
  }
  imgUrl.value = phdata[num - 1]?.img || ''
  path.value = phdata[num - 1]?.title || ''
}, 3000)

// 组件卸载时清除定时器
import { onUnmounted } from 'vue'
onUnmounted(() => {
  clearInterval(timeId)
})
</script>
<style scoped>
.bep {
  height: 100dvh;
  width: 100vw;
  /* background-color: #F5F5F5; */
}

.nav {
  width: 100vw;
  height: 3.38rem;
  background-color: #951D1D;
}

.header {
  text-align: center;
  position: relative;
}

.arrow {
  position: absolute;
  left: 0.94rem;
  top: 0.5rem;
  width: 1.5rem;
  height: 1.5rem;
  font-size: 1.75rem;
  color: #951D1D;
}

.header h1 {
  line-height: 3.19rem;
  color: rgba(229, 193, 128, 1);
  font-size: 1.75rem;
  font-family: SourceHanSansSC-regular;
}

.selection_img {
  width: 100vw;
  height: 80%;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
}

.selection_img .item {
  width: 22.75rem;
  height: 10.88rem;
}

.selection_img h2 {
  display: inline-block;
  width: 18.31rem;
  height: 2.25rem;
  line-height: 2.25rem;
  color: rgba(234, 192, 124, 1);
  font-size: 1.5rem;
  text-align: center;
  font-weight: normal;
  font-family: SourceHanSansSC-regular;
}
</style>
