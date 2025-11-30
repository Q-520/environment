<template>
  <div id="main">
    <h2 id="draw">绘画区</h2>
    <p class="intro draw-intro">
      绘画不仅是色彩与线条的游戏，更是孩子们向世界表达环保心声的最美语言。
      以下作品均来自“环保小卫士”之手：他们用画笔呼吁节约用水、爱护森林、守护地球。
      哪一幅触动了你？别忘了给作品点个赞，让绿色创意被更多人看见！
    </p>

    <div class="img-row">
      <div v-for="i in 16" :key="'d'+i" class="img-box">
        <img :src="`../public/draw${i}.png`" @load="initLike" />
      </div>
    </div>

    <h2 id="hand" style="margin-top: 100px;">手工区</h2>
    <p class="intro hand-intro">
      废旧纸盒、饮料瓶、旧报纸……在巧手下摇身一变，成为实用又有趣的环保小物。
      手工区记录了“变废为宝”的奇妙旅程：减少垃圾、循环利用，从每一次动手开始。
      快来 pick 你心仪的手工作品，送上一颗小红心，一起把环保理念传递给更多人！
    </p>

    <div class="img-row">
      <div v-for="i in 14" :key="'h'+i" class="img-box">
        <img :src="`../public/hand${i}.png`" @load="initLike" />
      </div>
    </div>
  </div>

  <footer>
    <p>&copy; 2025 绿色地球. 保护环境，人人有责</p>
    <div class="social-links">
      <a href="#">📧</a>
      <a href="#">📘</a>
      <a href="#">🐦</a>
      <a href="#">📷</a>
    </div>
  </footer>
</template>

<script setup>
import { onMounted } from 'vue'

const key = 'env_like_'
const getLike = id => parseInt(localStorage.getItem(key + id) || '0')
const setLike = (id, v) => localStorage.setItem(key + id, v)

function initLike(e) {
  const img = e.target
  const id = img.src.split('/').pop()?.replace(/\.\w+$/, '')
  if (!id) return
  const box = img.parentElement
  if (box.querySelector('.like-btn')) return   // 防重复

  /* 容器 */
  const btn = document.createElement('div')
  btn.className = 'like-btn'
  btn.innerHTML = '❤'
  const count = document.createElement('span')
  count.className = 'like-count'
  const cnt = getLike(id)
  count.textContent = cnt
  if (cnt) btn.classList.add('liked')
  btn.appendChild(count)
  box.appendChild(btn)

  /* 点击事件 */
  btn.onclick = ev => {
    ev.stopPropagation()
    const liked = btn.classList.contains('liked')
    const newCnt = liked ? getLike(id) - 1 : getLike(id) + 1
    setLike(id, newCnt)
    count.textContent = newCnt
    btn.classList.toggle('liked', !liked)

    /* 1. 按钮放大-回弹 */
    btn.style.transform = 'scale(1.4)'
    setTimeout(() => { btn.style.transform = '' }, 300)

    /* 2. 数字闪烁 */
    count.style.animation = 'none'
    count.offsetWidth /* 强制重排 */
    count.style.animation = 'pop .3s'
  }
}

onMounted(() => {
  // 锚点平滑滚动
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.hash)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
})
</script>

<style scoped>
/* ========= 整体容器 ========= */
#main {
	background: #ffffff;
	border-radius: 16px;
	box-shadow: 0 8px 30px rgba(46, 125, 50, .15);
	padding: 50px 60px;
	margin: 40px auto 60px;
	width: 1200px;
	line-height: 1.8;
	font-size: 30px;
	color: #333;
}

h2 {
  font-size: 40px;
  margin: 20 0 20px;
  color: #2e7d32;
  border-left: 5px solid #4caf50;
  padding-left: 12px;
}

.intro {
  text-indent: 2em;
  margin: 0 0 25px;
  font-size: 20px;
  color: #555;
  text-align: justify;
}

/* ========= 图片网格 ========= */
.img-row {
  display: flex;
  flex-wrap: wrap;
  gap: 100px;
  margin-bottom: 40px;
}

.img-box {
  position: relative;
  width: 300px;
  height: 200px;
}

.img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

/* ===== 按钮本体 ===== */
.like-btn {
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 36px;
  height: 36px;
  background: #fff;
  border: 2px solid #e0e0e0;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: transform .3s, background .3s, border-color .3s;
  user-select: none;
}
.like-btn.liked {
  border-color: #ff6b6b;
  background: #ffe0e0;
}
.like-btn:hover {
  transform: scale(1.15);
}

/* ===== 数字角标 ===== */
.like-count {
  position: absolute;
  right: -2px;
  top: -8px;
  background: #ff6b6b;
  color: #fff;
  font-size: 12px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 10px;
  line-height: 1;
  animation: none;
}

/* ===== 动画定义 ===== */
@keyframes pop {
  0%  { transform: scale(1); }
  50% { transform: scale(1.3); }
  100%{ transform: scale(1); }
}
</style>