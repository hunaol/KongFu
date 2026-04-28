<template>
  <div class="home">
    <div class="header">
      <h1>数字祭孔元宇宙</h1>
      <div class="text"> 千年祭孔 数字新生 </div>
    </div>
    <div class="body">
      <div class="item">
        <router-link to="/Jisi">
          <img src="../../img/群组_4@1x.png" alt="">
        </router-link>
      </div>
      <div class="item">
        <router-link to="/cloud">
          <img src="../../img/群组_5@1x.png" alt="">
        </router-link>
      </div>
      <div class="item">
        <router-link to="/tools">
          <img src="../../img/群组_3@1x.png" alt="">
        </router-link>
      </div>
      <div class="item">
        <router-link to="/eachother">
          <img src="../../img/群组_6@1x.png" alt="">
        </router-link>
      </div>

    </div>
    <bottom_nav></bottom_nav>
  </div>
</template>
<script lang="ts" setup>
import bottom_nav from '@/common/bottom_nav.vue'
</script>
<style scoped>
.home {
  height: 100vh;
  width: 100%;
}

.header {
  height: 14.93rem;
  width: 100%;
  background-image:
    linear-gradient(rgba(149, 29, 29, 1), rgba(149, 29, 29, 1)),
    url('../../img/home.png');
  background-repeat: no-repeat, no-repeat;
  background-position: top center, center top;
  background-size: 100% 6rem, cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  /* 保证子元素不超出圆弧 */
}

.header h1 {
  width: 17.88rem;
  height: 4.06rem;
  line-height: 3.06rem;
  color: rgba(234, 192, 124, 1);
  font-size: 2.13rem;
  text-align: center;
  font-family: SourceHanSansSC-regular;
  margin-top: 4.88rem;
  font-weight: normal;
}

.text {
  /* background: url(../../img/群组_2@1x.png) no-repeat center center; */
  background-image: url(../../img/群组_2@1x.png);
  background-size: cover;
  text-align: center;
  /* width: 100%; */
  width: 18.95rem;
  height: 0.63rem;
  line-height: 0.36rem;
  color: rgba(234, 192, 124, 1);
  font-size: 0.94rem;
  text-align: center;
  font-family: SourceHanSansSC-regular;
}

.body {
  display: grid;
  /* background-color: skyblue; */
  grid-template-columns: repeat(2, 11.13em);
  grid-template-rows: repeat(2, 14.31rem);
  gap: 2.5rem;
  justify-content: space-evenly;
  align-items: center;
  /* flex-wrap: wrap; */
  margin-top: 2.13rem;
}

.item {
  width: 11.13em;
  /* 设置 .item 的宽度 */
  height: 13.31rem;
  /* 设置 .item 的高度 */
  /* background-color: pink; */
}
</style>
