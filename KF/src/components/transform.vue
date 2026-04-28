<template>
  <div class="transform">
    <div class="text">
      <img src="../../img/图片_2@1x.png" alt="">
    </div>
    <button class="btn" @click="enterHome">点击进入</button>
  </div>
</template>
<script lang="ts" setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const enterHome = () => {
  router.push({ name: 'home' })
}
</script>
<style scoped>
.transform {
  padding: 1px;
  min-height: 100dvh;
  width: 100%;
  /* background-color: pink; */
  background: url('../../img/图片_1@1x.png') no-repeat center center;
  background-size: cover;
  position: relative;
}

.text {
  width: 14.13rem;
  /* 图片实际宽度 */
  height: 28.38rem;
  /* 图片实际高度 */
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.text img {
  width: 100%;
  height: auto;
}

.btn {
  position: absolute;
  bottom: 5rem;
  left: 50%;
  transform: translateX(-50%);
  color: #BD3124;
  font-size: 1.75rem;
  width: 12.5rem;
  height: 3.13rem;
  border-radius: 3.13rem;
  border: none;
}
</style>
