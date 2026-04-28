<template>
  <div class="regist">
    <div class="title">
      <p>注册</p>
    </div>
    <div class="vant">
      <van-form>
        <van-cell-group inset>
          <van-field v-model="username" name="username" label="用户名" placeholder="用户名"
            :rules="[{ required: true, message: '请填写用户名' }]" />
          <van-field v-model="password" type="password" name="password" label="密码" placeholder="密码"
            :rules="[{ required: true, message: '请填写密码' }]" />
        </van-cell-group>
        <span v-if="errorMessage" class="error">{{ errorMessage }}</span>
        <div style="margin: 16px;">
          <van-button class="btn" round block type="primary" native-type="submit" @click="regist">
            提交
          </van-button>
        </div>
      </van-form>
    </div>
    <p class="reg" @click="goToRegister">已注册账号？去登录</p>
  </div>
</template>
<script lang="ts" setup>
import registApi from '@/api/regist'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const username = ref('')
const password = ref('')
const errorMessage = ref('')
const regist = async () => {
  const res = await registApi({ username: username.value, password: password.value })
  console.log(res.data)
  if (res.data.success) {
    // 注册成功，跳转到首页
    errorMessage.value = ''
    // 存储token
    localStorage.setItem('token', res.data.token)
    router.push('/transform')
  } else {
    // 注册失败，显示错误信息
    errorMessage.value = res.data.message
  }
}
const goToRegister = () => {
  // 跳转到登录页
  router.push('/login')
}



</script>
<style scoped>
.regist {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  background: url(../../img/图片_1@1x.png) no-repeat center center;
  background-size: cover;
}

.vant {
  position: relative;
}

.btn {
  margin-top: 2rem;
}

.title {
  font-size: 2rem;
  margin-bottom: 2rem;
  margin-top: 1rem;
  color: #fff;
  font-weight: normal;
  width: 100%;
  text-align: center;
}

.reg {
  font-size: 1rem;
  color: #fff;
  /* margin-top: 1rem; */
  text-align: center;
}

span {
  color: #ccc;
  position: absolute;
  bottom: 4rem;
  left: 1.4rem;
}
</style>