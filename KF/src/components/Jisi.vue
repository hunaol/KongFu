<template>
  <div class="Jisi">
    <div class="header">
      <div class="back" @click="enterHome">&lt;</div>
      <h1>祭器大典</h1>
      <div class="video">
        <img src="../../img/图片_3@1x.png" alt="">
      </div>
    </div>
    <div class="body">
      <h3>祭孔大典</h3>
      <p>
        祭孔大典是专门祭祀孔子的大型庙堂乐舞活动，集乐、歌、舞、礼为一体，也称为“丁祭乐舞”“大成乐舞”，其礼仪要求“必丰、必洁、必诚、必敬”。祭孔大典用音乐、舞蹈等形式展现儒家思想文化，形象地阐释儒家学说中“礼”的含义，表达“仁者爱人”“以礼立人”的思想。
      </p>
    </div>
    <div class="bf_p">
      <div class="node" @click="enterPhoto">
      </div>
    </div>
    <div class="phptos">
      <div class="item">
        <img src="../../img/图片_3@1x.png" alt="">
      </div>
      <div class="item">
        <img src="../../img/图片_3_Copy_1@1x.png" alt="">
      </div>
      <div class="item">
        <img src="../../img/图片_3_Copy_2@1x.png" alt="">
      </div>
    </div>
    <bottom_nav></bottom_nav>

  </div>
</template>
<script lang="ts" setup>
import bottom_nav from '@/common/bottom_nav.vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const enterPhoto = () => {
  router.push({ path: '/BeautifulPhoto' })
}
const enterHome = () => {
  router.push({ name: 'home' })
}
</script>
<style scoped>
.Jisi {
  min-height: 100dvh;
  width: 100%;
  /* background-color: #F5F5F5; */
  display: flex;
  flex-direction: column;
  /* justify-content: center; */
  align-items: center;
  padding-bottom: var(--bottom-nav-height);
}

.header {
  height: 15.5rem;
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

.video {
  position: absolute;
  width: 22.75rem;
  height: 14rem;
  top: 50%;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 1.5rem;
  overflow: hidden;
}

.video img {
  width: 100%;
  height: 100%;
}

.body {
  height: 12.69rem;
  width: 22.75rem;
  margin-top: 7.19rem;
  background-color: pink;
  background: url(../../img/jisitext.png) no-repeat center center;
  background-size: cover;
  padding: 1.19rem 1.56rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.body h3 {
  line-height: 2.25rem;
  color: rgba(234, 192, 124, 1);
  font-size: 1.38rem;
  font-family: SourceHanSansSC-regular;
  font-weight: normal;
}

.body p {
  margin-top: 0.19rem;
  text-indent: 2em;
  line-height: 1.25rem;
  color: rgba(234, 192, 124, 1);
  font-size: 0.81rem;
  text-align: justify;
  font-family: SourceHanSansSC-regular;
}

.bf_p {
  width: 100%;
  display: flex;
  justify-content: center;
  /* align-items: center; */
}

.bf_p .node {
  background: url(../../img/群组_17@1x.png) no-repeat center center;
  background-size: cover;
  width: 60%;
  height: 2rem;
  margin-top: 0.69em;
}

.phptos {
  margin-top: 0.81rem;
  width: 22.75rem;
  height: 6.56rem;
  /* background-color: pink; */
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.phptos .item {
  width: 6.88rem;
  height: 6.56rem;
  /* background-color: skyblue; */
  border-radius: 1rem;
}
</style>
