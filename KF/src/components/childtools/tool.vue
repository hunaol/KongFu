<template>
  <div class="jue">
    <childHeader>
    </childHeader>
    <div class="img">
      <img :src="currentTool.img" alt="">
    </div>
    <!-- 矩形_2@1x.png -->
    <div class="more">
      <p>详情介绍</p>
    </div>
    <div class="text">
      <p>
        {{ currentTool.desc }}
      </p>
    </div>
    <bottom_nav>
    </bottom_nav>
  </div>
</template>
<script lang="ts" setup>
import childHeader from '@/common/childHeader.vue'
import bottom_nav from '@/common/bottom_nav.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { TOOL_MAP } from '../tools'
import type { ComputedRef } from 'vue'

const route = useRoute()
interface Tool {
  title: string
  img: string
  desc: string
}
const currentTool: ComputedRef<Tool> = computed(() => {
  const id = String(route.params.id || '1')
  return TOOL_MAP[id] || { title: '', img: '', desc: '' }
})
</script>
<style scoped>
.jue {
  width: 100%;
  height: 100vh;
  /* background-color: #951D1D; */
  display: flex;
  flex-direction: column;
}

.img {
  width: 100%;
}

.img img {
  width: 100%;
}

.more {
  width: 22.81rem;
  height: 3.88rem;
  background-image: url('../../../img/矩形_2@1x.png');
  background-size: cover;
  margin: 1.38rem auto;
  text-align: center;
  line-height: 3.19rem;
  font-size: 1.5rem;
  padding: 0.36rem 6.18rem;
}

.more p {
  color: rgba(255, 255, 255, 1);
  font-size: 1.38rem;
  font-family: SourceHanSansSC-regular;
}

.text {
  width: 19.69rem;
  height: 12.31rem;
  margin: 0 auto;
}

.text p {
  line-height: 1.5rem;
  color: rgba(51, 51, 51, 1);
  font-size: 1.06rem;
  text-align: justify;
  font-family: SourceHanSansSC-regular;
}
</style>
