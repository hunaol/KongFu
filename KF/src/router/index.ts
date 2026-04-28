import { createRouter, createWebHistory } from 'vue-router'
import home from '@/components/home.vue'
import eachother from '@/components/eachother.vue'
import cloud from '@/components/cloud.vue'
import transform from '@/components/transform.vue'
import tools from '@/components/tools.vue'
import personal from '@/components/personal.vue'
import Jisi from '@/components/Jisi.vue'
import BeautifulPhoto from '@/components/BeautifulPhoto.vue'
import regist from '@/components/regist.vue'
import login from '@/components/login.vue'

const routes = [
  {
    path: '/home',
    name: 'home',
    component: home
  },
  {
    path: '/eachother',
    name: 'eachother',
    component: eachother
  },
  {
    path: '/cloud',
    name: 'cloud',
    component: cloud
  },
  {
    path: '/transform',
    name: 'transform',
    component: transform
  },
  {
    path: '/tools',
    name: 'tools',
    component: tools,
  },
  {
    path: '/personal',
    name: 'personal',
    component: personal
  },
  {
    path: '/Jisi',
    name: 'Jisi',
    component: Jisi
  },
  {
    path: '/login',
    name: 'login',
    component: login
  },
  {
    path: '/',
    redirect: '/login'
  }, {
    path: '/BeautifulPhoto',
    name: 'BeautifulPhoto',
    component: BeautifulPhoto
  },
  {
    path: '/tools/tool/:id',
    name: 'tool',
    component: () => import('@/components/childtools/tool.vue')
  },
  {
    path: '/eachother/mannerProblems',
    name: 'mannerProblems',
    component: () => import('@/components/childtools/mannerProblems.vue')

  },
  {
    path: '/regist',
    name: 'regist',
    component: regist
  }
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
