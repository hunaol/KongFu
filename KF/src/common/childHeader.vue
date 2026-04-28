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

// 工具数据映射
const toolMap = {
  '1': '爵',
  '2': '登',
  '3': '豆',
  '4': '铏',
  '5': '簠',
  '6': '簋'
}

const getTitleByRouteName = (name: string) => {
  if (name === 'tool') {
    const id = (route.params.id || '1')
    // 确保number类型
    // const idStr = Number(id)
    const toolTitle = toolMap[id] || '爵'
    return `祭器图解·${toolTitle}`
  } else if (name === 'mannerProblems') {
    return '祭孔礼仪问题'
  }
  return '  '
}

const title = computed(() => {
  return getTitleByRouteName(route.name as string)
})


const enterHome = () => {
  router.back()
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
  display: block;
  width: calc(100% - 5rem);
  max-width: 18rem;
  height: 3.19rem;
  line-height: 3.19rem;
  color: rgba(255, 255, 255, 1);
  font-size: 1.75rem;
  text-align: center;
  font-family: SourceHanSansSC-regular;
  font-weight: normal;
  white-space: nowrap;
}
</style>
