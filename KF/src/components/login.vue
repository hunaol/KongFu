<template>
  <div class="login">
    <div class="title">
      <p>登录</p>
    </div>
    <!-- <form @submit.prevent="login">
      <div>
        <div v-if="errorMessage" class="error">{{ errorMessage }}</div>
        <label for="username">用户名：</label>
        <input v-model="username" id="username" type="text" placeholder="请输入用户名" />
      </div>
      <div>
        <label for="password">密码：</label>
        <input v-model="password" id="password" type="password" placeholder="请输入密码" />
      </div>
      <button type="submit">登录</button>
    </form> -->
    <div class="vant">
      <van-form>
        <van-cell-group inset>
          <van-field v-model="username" name="username" label="用户名" placeholder="用户名"
            :rules="[{ required: true, message: '请填写用户名' }]" />
          <van-field v-model="password" type="password" name="password" label="密码" placeholder="密码"
            :rules="[{ required: true, message: '请填写密码' }]" />
          <span v-if="errorMessage" class="error">{{ errorMessage }}</span>
        </van-cell-group>
        <div style="margin: 16px;">

          <van-button class="btn" round block type="primary" native-type="submit" @click="login">
            提交
          </van-button>
        </div>
      </van-form>
    </div>
    <p class="reg" @click="goToRegister">没有账号？去注册</p>
  </div>
</template>
<script lang="ts" setup>
import loginApi from '@/api/login'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const username = ref('')
const password = ref('')
const errorMessage = ref('')
const login = async () => {
  const res = await loginApi({ username: username.value, password: password.value })
  console.log(res.data)
  if (res.data.success) {
    // 登录成功，跳转到首页
    errorMessage.value = ''
    // 存储token
    localStorage.setItem('token', res.data.token)
    router.push('/transform')
  } else {
    errorMessage.value = res.data.message
  }
}
const goToRegister = () => {
  // 跳转到注册页
  router.push('/regist')
}



</script>
<style scoped>
.login {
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