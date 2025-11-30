<template>
  <div id="main">
    <!-- 1. 走马灯 -->
    <div class="carousel">
      <div class="carousel-inner" :style="{ transform: `translateX(-${current * 100}%)` }">
        <div v-for="(img, i) in images" :key="i" class="carousel-item">
          <img :src="img.src" :alt="img.alt" />
          <div class="carousel-caption">{{ img.text }}</div>
        </div>
      </div>

      <!-- 左右箭头 -->
      <button class="arrow left" @click="prev">‹</button>
      <button class="arrow right" @click="next">›</button>

      <!-- 指示点 -->
      <div class="dots">
        <span
          v-for="(_, i) in images"
          :key="i"
          :class="{ active: i === current }"
          @click="current = i"
        />
      </div>
    </div>

    <!-- 2. 原首页内容 -->
    <h1>欢迎来到绿色地球</h1>
    <p class="intro">
      在这里，我们关注地球的未来，倡导绿色生活，传播环保知识。<br />
      通过互动游戏、环保课堂、百科知识等多种形式，<br />
      让环保变得有趣、易懂、可参与。
    </p>

    <div class="features">
      <div class="card">
        <h3>🌱 环保课堂</h3>
        <p>学习环保知识，了解垃圾分类、水资源保护、气候变化等议题。</p>
        <router-link to="/kt">立即学习</router-link>
      </div>
      <div class="card">
        <h3>🎮 环保游戏</h3>
        <p>通过趣味问答和互动游戏，轻松掌握环保知识。</p>
        <router-link to="/yx">开始游戏</router-link>
      </div>
      <div class="card">
        <h3>📚 环保百科</h3>
        <p>查阅环保术语、政策法规、绿色生活小贴士。</p>
        <router-link to="/bk">查看更多</router-link>
      </div>
      <div class="card">
        <h3>🌍 环保卫士</h3>
        <p>展示环保作品，分享绿色创意，成为环保小达人。</p>
        <router-link to="/ws">加入我们</router-link>
      </div>
    </div>

    <div class="quote">
      <p>“地球不是我们从祖先那里继承的，而是我们从子孙那里借来的。”</p>
      <span>—— 环保格言</span>
    </div>
  </div>

  <!-- 页脚 -->
  <div id="footer">
    <footer>
      <p>&copy; 2025 绿色地球. 保护环境，人人有责</p>
      <div class="social-links">
        <a href="#">📧</a>
        <a href="#">📘</a>
        <a href="#">🐦</a>
        <a href="#">📷</a>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 轮播图数据：public 文件夹放置图片
const images = [
  { src: './carousel1.jpg', alt: '地球一小时',text:'地球一小时 熄灯为地球'},
  { src: './carousel2.jpg', alt: '垃圾分类', text: '垃圾分类 从我做起' },
  { src: './carousel3.jpg', alt: '低碳出行', text: '低碳出行 绿色生活' },
  { src: './carousel4.png', alt: '保护水资源', text: '珍惜每一滴水' },
  { src: './carousel5.jpg', alt: '植树造林', text: '多一棵树 多一片蓝' }
]

const current = ref(0)
let timer = null

const next = () => (current.value = (current.value + 1) % images.length)
const prev = () => (current.value = (current.value - 1 + images.length) % images.length)

onMounted(() => (timer = setInterval(next, 4000)))
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
/* 轮播图容器 */
.carousel {
  position: relative;
  margin-top: 50px;
  margin-left: 15%;
  width: 70%;
  height: 820px;
  overflow: hidden;
  border-radius: 16px;
  margin-bottom: 40px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
}

/* 轨道 */
.carousel-inner {
  display: flex;
  height: 100%;
  transition: transform 0.6s ease;
}

/* 单张幻灯片 */
.carousel-item {
  min-width: 100%;
  height: 100%;
  position: relative;
}
.carousel-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.carousel-caption {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 22px;
  letter-spacing: 2px;
}

/* 左右箭头 */
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.7);
  border: none;
  font-size: 36px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  line-height: 50px;
  transition: background 0.3s;
}
.arrow:hover {
  background: #fff;
}
.left {
  left: 20px;
}
.right {
  right: 20px;
}

/* 指示点 */
.dots {
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
}
.dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: background 0.3s;
}
.dots span.active {
  background: #4caf50;
}

/* 原首页样式不变 */
h1 {
  text-align: center;
  font-size: 50px;
  color: #2e7d32;
  margin-bottom: 20px;
}
.intro {
  text-align: center;
  font-size: 22px;
  color: #555;
  margin-bottom: 40px;
}
.features {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 30px;
}
.card {
  flex: 1 1 45%;
  background: #f1f8e9;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.card h3 {
  font-size: 26px;
  color: #388e3c;
  margin-bottom: 10px;
}
.card p {
  font-size: 18px;
  margin-bottom: 15px;
}
.card a {
  display: inline-block;
  background: linear-gradient(135deg, #4caf50, #2e7d32);
  color: #fff;
  padding: 10px 20px;
  border-radius: 25px;
  text-decoration: none;
  font-size: 16px;
  transition: all 0.3s;
}
.card a:hover {
  background: linear-gradient(135deg, #43a047, #1b5e20);
  transform: scale(1.05);
}
.quote {
  margin-top: 50px;
  text-align: center;
  font-style: italic;
  color: #555;
}
.quote p {
  font-size: 24px;
}
.quote span {
  font-size: 18px;
  color: #777;
}

/* 响应式：手机端缩小高度 */
@media (max-width: 600px) {
  .carousel {
    height: 240px;
  }
  .carousel-caption {
    font-size: 16px;
    padding: 6px 12px;
  }
  .arrow {
    width: 36px;
    height: 36px;
    font-size: 24px;
    line-height: 36px;
  }
}
</style>