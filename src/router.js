import { createRouter, createWebHashHistory } from 'vue-router'
import Kt from './components/Kt.vue'
import Bk from './components/Bk.vue'
import Ws from './components/Ws.vue'
import Yx from './components/Yx.vue'
import Sy from './components/Sy.vue'
import Ours from './components/Ours.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
      { path: '/', redirect: '/sy' },
      { path: '/sy', component: Sy },
      { path: '/kt', component: Kt },
      { path: '/yx', component: Yx },
      { path: '/ws', component: Ws },
      { path: '/bk', component: Bk },
      { path: '/ours', component: Ours },
    ],
})

export default router