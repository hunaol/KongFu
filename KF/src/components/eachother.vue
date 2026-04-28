<template>
  <div class="each">

    <samllHeader></samllHeader>
    <div class="main">
      <div class="item">
        <router-link to="/eachother/mannerProblems">
          <img src="../../img/群组_2@1x (1).png" alt="">
        </router-link>
      </div>
      <div class="item">
        <img src="../../img/群组_1_Copy_2@1x.png" alt="">
      </div>
      <div class="item">
        <img src="../../img/群组_1_Copy_1@1x.png" alt="">
      </div>
      <div class="item">
        <img src="../../img/群组_1@1x (2).png" alt="">
      </div>
    </div>
    <div class="footer">
    </div>
    <bottom_nav></bottom_nav>
  </div>
</template>
<script lang="ts" setup>
import bottom_nav from '@/common/bottom_nav.vue'
import samllHeader from '@/common/samllHeader.vue'  
</script>
<style scoped>
.each {
  height: 100dvh;
  width: 100vw;
  /* background-color: #F5F5F5; */
}

.main {
  height: 73vh;
  width: 100vw;
  /* background-color: #ccc; */
  display: grid;
  grid-template-columns: repeat(2, 12rem);
  grid-template-rows: repeat(2, 16rem);
  grid-gap: 2rem;
  justify-content: center;
}

.item {
  margin-top: 5rem;
  width: 12rem;
  height: 16rem;
  /* background-color: pink; */
}

.item img {
  width: 100%;
  height: 100%;
}



.footer {
  width: 100vw;
  height: 4.63rem;
  background-color: skyblue;
  background: url(../../img/图片_4@1x.png) no-repeat center center;
  background-size: cover;
}
</style>
