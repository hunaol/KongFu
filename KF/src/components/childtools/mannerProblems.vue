<template>
  <div class="mannerProblems">
    <childHeader></childHeader>
    <div class="content">
      <div class="card">
        <div class="card-header">第{{ currentIndex + 1 }}题/{{ problems.length }}题</div>
        <div class="progress-track">
          <div class="progress-fill" :style="{ width: progressWidth }"></div>
        </div>

        <div class="problem-title">{{ currentProblem.title }}</div>

        <div class="problem-options">
          <div v-for="option in currentProblem.options" :key="option.id" class="problem-option"
            :class="optionClass(option.id)" @click="chooseOption(option.id)">
            <span class="option-text">{{ option.text }}</span>
            <span class="option-mark"></span>
          </div>
        </div>

        <div class="footer">
          <button class="footer-button secondary" :disabled="currentIndex === 0" @click="prevQuestion">
            上一题
          </button>
          <button class="footer-button primary" @click="nextQuestion">
            {{ nextButtonText }}
          </button>
        </div>
      </div>
    </div>
    <bottom_nav></bottom_nav>
  </div>
</template>

<script lang="ts" setup>
import childHeader from '@/common/childHeader.vue'
import bottom_nav from '@/common/bottom_nav.vue'
import { computed, ref, onMounted } from 'vue'
import { getQues } from '@/api/getQues'



type Option = {
  id: string
  text: string
}

interface Problem {
  id: number
  title: string
  options: Option[]
  answerId: string
}
const problems = ref<Problem[]>([])

onMounted(async () => {
  const res = await getQues()
  // console.log(res.data.data)
  problems.value = res.data.data
})

// const problems: Problem[] = [
//   {
//     id: 1,
//     title: '下列哪项不属于祭孔礼仪中的“三献”礼？',
//     options: [
//       { id: 'A', text: '初献' },
//       { id: 'B', text: '亚献' },
//       { id: 'C', text: '终献' },
//       { id: 'D', text: '复献' }
//     ],
//     answerId: 'D'
//   },
//   {
//     id: 2,
//     title: '祭孔礼仪中，通常首先进行的是哪一步？',
//     options: [
//       { id: 'A', text: '上香' },
//       { id: 'B', text: '行礼' },
//       { id: 'C', text: '献爵' },
//       { id: 'D', text: '献花' }
//     ],
//     answerId: 'A'
//   },
//   {
//     id: 3,
//     title: '祭孔活动体现的核心文化精神更接近以下哪项？',
//     options: [
//       { id: 'A', text: '尊师重道' },
//       { id: 'B', text: '及时行乐' },
//       { id: 'C', text: '崇尚武力' },
//       { id: 'D', text: '避世隐居' }
//     ],
//     answerId: 'A'
//   },
//   {
//     id: 4,
//     title: '在庄重场景中，礼仪动作应以哪种状态为宜？',
//     options: [
//       { id: 'A', text: '随意自然即可' },
//       { id: 'B', text: '夸张快速' },
//       { id: 'C', text: '端正缓和' },
//       { id: 'D', text: '轻松嬉笑' }
//     ],
//     answerId: 'C'
//   },
//   {
//     id: 5,
//     title: '祭祀场合的着装更应强调什么？',
//     options: [
//       { id: 'A', text: '鲜艳夸张' },
//       { id: 'B', text: '整洁庄重' },
//       { id: 'C', text: '个性张扬' },
//       { id: 'D', text: '运动便捷' }
//     ],
//     answerId: 'B'
//   },
//   {
//     id: 6,
//     title: '以下哪项更符合礼仪中的队列秩序要求？',
//     options: [
//       { id: 'A', text: '随意站位' },
//       { id: 'B', text: '抢先移动' },
//       { id: 'C', text: '依次就位' },
//       { id: 'D', text: '边走边聊' }
//     ],
//     answerId: 'C'
//   },
//   {
//     id: 7,
//     title: '行礼时目光和神态应如何把握？',
//     options: [
//       { id: 'A', text: '东张西望' },
//       { id: 'B', text: '专注肃穆' },
//       { id: 'C', text: '神情夸张' },
//       { id: 'D', text: '低头玩手机' }
//     ],
//     answerId: 'B'
//   },
//   {
//     id: 8,
//     title: '礼仪流程中，完成当前动作后应如何衔接？',
//     options: [
//       { id: 'A', text: '等待引导再进行下一步' },
//       { id: 'B', text: '立刻离场' },
//       { id: 'C', text: '随意插队' },
//       { id: 'D', text: '与他人交谈' }
//     ],
//     answerId: 'A'
//   },
//   {
//     id: 9,
//     title: '祭孔礼仪教育的现实意义不包括以下哪项？',
//     options: [
//       { id: 'A', text: '传承优秀文化' },
//       { id: 'B', text: '提升礼仪素养' },
//       { id: 'C', text: '弱化价值认同' },
//       { id: 'D', text: '增强文化自信' }
//     ],
//     answerId: 'C'
//   },
//   {
//     id: 10,
//     title: '当全部题目完成后，最合理的操作是？',
//     options: [
//       { id: 'A', text: '查看答题结果' },
//       { id: 'B', text: '关闭页面不保存' },
//       { id: 'C', text: '随机修改答案' },
//       { id: 'D', text: '重复乱点' }
//     ],
//     answerId: 'A'
//   }
// ]

const currentIndex = ref(0)
const selectedMap = ref<Record<number, string>>({})
const isFinished = ref(false)

const defaultProblem: Problem = {
  id: 0,
  title: '',
  options: [],
  answerId: ''
}
const currentProblem = computed<Problem>(() => problems.value[currentIndex.value] ?? defaultProblem)
const progressWidth = computed(() => `${((currentIndex.value + 1) / problems.value.length) * 100}%`)
const nextButtonText = computed(() => {
  if (isFinished.value && currentIndex.value === problems.value.length - 1) return '再来一次'
  if (currentIndex.value === problems.value.length - 1) return '完成'
  return '下一题'
})

const chooseOption = (optionId: string) => {
  if (isFinished.value) return
  selectedMap.value[currentProblem.value.id] = optionId
}

const optionClass = (optionId: string) => {
  const selectedId = selectedMap.value[currentProblem.value.id]
  const isSelected = selectedId === optionId
  const isCorrect = currentProblem.value.answerId === optionId

  return {
    selected: isSelected,
    correct: isFinished.value && isCorrect,
    wrong: isFinished.value && isSelected && !isCorrect
  }
}

const nextQuestion = () => {
  if (isFinished.value) {
    if (currentIndex.value === problems.value.length - 1) {
      restartQuiz()
      return
    }
    if (currentIndex.value < problems.value.length - 1) {
      currentIndex.value += 1
    }
    return
  }

  const currentId = currentProblem.value.id
  if (!selectedMap.value[currentId]) return

  if (currentIndex.value < problems.value.length - 1) {
    currentIndex.value += 1
    return
  }

  // 仅在点击“完成”时统一判题，并回到第一题查看结果
  isFinished.value = true
  currentIndex.value = 0
}

const restartQuiz = () => {
  selectedMap.value = {}
  isFinished.value = false
  currentIndex.value = 0
}

const prevQuestion = () => {
  if (currentIndex.value > 0) {
    currentIndex.value -= 1
  }
}
</script>

<style scoped>
.mannerProblems {
  width: 100%;
  min-height: 100dvh;
  background-color: #f2f2f2;
}

.content {
  padding: 1rem 1rem 0.75rem;
}

.card {
  min-height: 34rem;
  border: none;
  border-radius: 0.88rem;
  padding: 1.15rem 1rem 1rem;
  background-color: #f6f6f6;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.card-header {
  font-size: 0.96rem;
  line-height: 1.5;
  color: #333;
  font-weight: 600;
}

.progress-track {
  width: 100%;
  height: 0.34rem;
  margin-top: 0.7rem;
  border-radius: 1rem;
  background-color: #e2e2e2;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 1rem;
  background-color: #9f1e1e;
  transition: width 0.25s ease;
}

.problem-title {
  margin-top: 0.95rem;
  font-size: 1.02rem;
  color: #333;
  line-height: 1.65;
  font-weight: 500;
}

.problem-options {
  margin-top: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.62rem;
}

.problem-option {
  min-height: 2.65rem;
  border: 1px solid #d1d1d1;
  border-radius: 0.7rem;
  padding: 0 0.85rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #3c3c3c;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.problem-option.selected {
  border-color: #4f88f1;
  background-color: #f4f8ff;
}

.problem-option.correct {
  border-color: #22a06b;
  background-color: #ebfff5;
}

.problem-option.wrong {
  border-color: #cf222e;
  background-color: #fff3f4;
}

.option-text {
  font-size: 0.98rem;
  line-height: 1.4;
}

.option-mark {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  border: 0.13rem solid #c0c0c0;
  box-sizing: border-box;
  position: relative;
}

.problem-option.selected .option-mark {
  border-color: #4f88f1;
}

.problem-option.selected .option-mark::after {
  content: '';
  position: absolute;
  inset: 0.18rem;
  border-radius: 50%;
  background-color: #4f88f1;
}

.problem-option.correct .option-mark {
  border-color: #22a06b;
}

.problem-option.correct .option-mark::after {
  content: '';
  position: absolute;
  inset: 0.18rem;
  border-radius: 50%;
  background-color: #22a06b;
}

.problem-option.wrong .option-mark {
  border-color: #cf222e;
}

.problem-option.wrong .option-mark::after {
  content: '';
  position: absolute;
  inset: 0.18rem;
  border-radius: 50%;
  background-color: #cf222e;
}

.footer {
  margin-top: auto;
  padding-top: 3.2rem;
  display: flex;
  justify-content: space-between;
  gap: 0.8rem;
}

.footer-button {
  width: 48%;
  height: 2.8rem;
  border-radius: 1.8rem;
  border: 1px solid #cfcfcf;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}

.footer-button.secondary {
  background-color: #f8f8f8;
  color: #8a1a1a;
}

.footer-button.primary {
  border-color: #9b1b1b;
  background-color: #9b1b1b;
  color: #fff;
}

.footer-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>