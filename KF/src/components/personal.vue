<template>
  <div class="personal page">
    <samllHeader></samllHeader>
    <div class="content">
      <h2>浏览记录</h2>
      <div class="record-list">
        <div class="record-item" v-for="item in records" :key="item.id">
          <div class="thumb">
            <img v-if="item.img" :src="item.img" :alt="item.title">
            <span v-else>图片</span>
          </div>
          <div class="record-main">
            <p class="title">{{ item.title }}</p>
            <p class="time">{{ item.time }}</p>
          </div>
        </div>
      </div>
    </div>
    <bottom_nav></bottom_nav>
  </div>
</template>
<script lang="ts" setup>
import bottom_nav from '@/common/bottom_nav.vue'
import samllHeader from '@/common/samllHeader.vue'
import { ref } from 'vue'

const records = ref([
  { id: 1, title: '祭孔大典', time: '2026-01-10 08:46', img: '../../img/图片_3_Copy_2@1x.png' },
  { id: 2, title: '祭孔大典', time: '2026-01-12 09:06', img: '../../img/图片_3_Copy_2@1x.png' },
  { id: 3, title: '祭孔大典', time: '2026-01-12 10:46', img: '../../img/图片_3_Copy_2@1x.png' }
])
</script>
<style scoped>
.personal {
  width: 100%;
  min-height: 100dvh;
  background-color: #f2f2f2;
}

.content {
  padding: 1.5rem;
}

.content h2 {
  color: #333;
  font-size: 1.75rem;
  font-weight: 500;
}

.record-list {
  margin-top: 1rem;
}

.record-item {
  display: flex;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid #d0d0d0;
}

.thumb {
  width: 5.38rem;
  height: 4.13rem;
  border-radius: 0.5rem;
  background-color: #d9d9d9;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
  font-size: 0.88rem;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.record-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.title {
  color: #2f2f2f;
  width: 7.06rem;
  height: 1.88rem;
  color: #333333;
  font-size: 1.13rem;
  font-family: SourceHanSansSC-regular, sans-serif;
  font-weight: 400;
  line-height: 1.56rem;
  letter-spacing: 0.08rem;
  text-align: left;
}

.time {
  color: #9f9f9f;
  font-size: 1rem;
  text-align: right;
}
</style>
