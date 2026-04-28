<template>
  <div class="cloud page">
    <samllHeader></samllHeader>
    <div class="video">
      <img src="../../img/轮播图_1_Copy_3@1x.png" alt="">
    </div>
    <div class="body">
      <div class="body-h">
        <div class="content-text">
          <div class="step-row">
            <h3>当前步骤：{{ currentStepText }}</h3>
            <div class="line">
              <div class="line-progress" :style="{ width: `${progress}%` }"></div>
              <div class="line-thumb" :style="{ left: `${progress}%` }"></div>
            </div>
          </div>
          <div class="body-b">
            <div class="item" :class="{ done: completedCount > 0, current: completedCount === 0 }"
              @click="changeStep(0)">
              <div class="text">{{ steps[0] }}</div>
            </div>
            <div class="item" :class="{ done: completedCount > 1, current: completedCount === 1 }"
              @click="changeStep(1)">
              <div class="text">{{ steps[1] }}</div>
            </div>
            <div class="item" :class="{ done: completedCount > 2, current: completedCount === 2 }"
              @click="changeStep(2)">
              <div class="text">{{ steps[2] }}</div>
            </div>
            <div class="item" :class="{ done: completedCount > 3, current: completedCount === 3 }"
              @click="changeStep(3)">
              <div class="text">{{ steps[3] }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="body-next">
        <div class="next-text">
          <p>点击上香按钮开始祭拜流程</p>
        </div>
      </div>
      <div class="btn">
        <div class="allback" @click="resetProcess">
          <p>重置流程</p>
        </div>
        <div class="start">
        </div>
      </div>

    </div>
    <bottom_nav></bottom_nav>
  </div>
</template>

<script lang="ts" setup>
import bottom_nav from '@/common/bottom_nav.vue'
import samllHeader from '@/common/samllHeader.vue'
import { computed, ref } from 'vue';
const steps = ['上香', '献花', '献爵', '行礼'];
const completedCount = ref(0);

const progress = computed(() => (completedCount.value / steps.length) * 100);
const currentStepText = computed(() => {
  if (completedCount.value === 0) {
    return '待开始';
  }
  if (completedCount.value >= steps.length) {
    return '已完成';
  }
  return steps[completedCount.value - 1];
});

const changeStep = (stepIndex: number) => {
  // Must click in order: 0 -> 1 -> 2 -> 3
  if (stepIndex === completedCount.value && completedCount.value < steps.length) {
    completedCount.value += 1;
  }
}
const resetProcess = () => {
  completedCount.value = 0;
}
</script>
<style scoped>
.cloud {
  width: 100%;
  background-color: #951D1D;
}

.video {
  width: 100%;
  height: 14rem;
}

.video img {
  width: 100%;
  height: 14rem;
}

.body {
  width: 100%;
  min-height: 59vh;
  /* background-color: #fff; */
  /* padding: 0.5rem; */
}

.body .body-h {
  width: 100%;
  padding: 2rem 2.5rem;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
}

.body .body-h::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url(../../img/border.png) no-repeat;
  background-size: 100% 100%;
  z-index: 0;
  pointer-events: none;
}

.content-text {
  position: relative;
  z-index: 1;
}

.step-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.8rem;
}

.body .body-h h3 {
  display: block;
  height: 1.56rem;
  line-height: 1.63rem;
  color: rgba(246, 246, 246, 1);
  font-size: 1.06rem;
  text-align: left;
  font-family: SourceHanSansSC-regular;
  font-weight: normal;
  white-space: nowrap;
}

.line {
  flex: 1;
  height: 0.13rem;
  background-color: rgba(229, 229, 229, 1);
  border-radius: 0.6rem;
  position: relative;
}

.line-progress {
  height: 100%;
  background-color: #eac07c;
  border-radius: 0.6rem;
  transition: width 0.3s ease;
}

.line-thumb {
  position: absolute;
  top: 50%;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  background-color: #eac07c;
  border: 2px solid #fff;
  transform: translate(-50%, -50%);
  transition: left 0.3s ease;
}

.body-b {
  width: 100%;
  height: 8.19rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  scroll-snap-type: x mandatory;
}

.body-b::-webkit-scrollbar {
  display: none;
}

.item {
  flex: 1 0 0;
  height: 8.19rem;
  background-color: #fff;
  background: url(../../img/m.png) no-repeat center center;
  background-size: cover;
  position: relative;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
  scroll-snap-align: start;
}

.item.current {
  transform: translateY(-0.15rem);
}

.item.done {
  opacity: 0.85;
}

.item .text {
  width: 1.25rem;
  height: 3.38rem;
  color: rgba(246, 246, 246, 1);
  font-size: 1.06rem;
  font-family: SourceHanSansSC-regular;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.body-next {
  width: 100%;
  height: 8.19rem;
  /* background-color: #fff; */
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 8.19rem;
}

.next-text {
  width: 22.5rem;
  height: 8.19rem;
  background: url(../../img/图片_2_Copy_1@1x.png);
}

.next-text p {
  color: rgba(149, 29, 29, 1);
  font-size: 1.25rem;
  font-family: SourceHanSansSC-regular;
}

.btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  color: #951D1D;
  font-size: 1.06rem;
  text-align: center;
  font-family: SourceHanSansSC-regular;
}

.btn .allback {
  background: url(../../img/图片_2_Copy_2@1x.png);
  width: 10rem;
  height: 2.75rem;
  text-align: center;
  line-height: 2.75rem;
}

.btn .start {
  width: 10rem;
  height: 2.75rem;
  text-align: center;
  line-height: 2.75rem;
  background: url(../../img/群组_4@1x\ \(1\).png);
}

@media (max-width: 400px) {
  .body-b {
    justify-content: flex-start;
    gap: 0.75rem;
    padding-bottom: 0.2rem;
  }

  .item {
    flex: 0 0 5.2rem;
  }
}
</style>
