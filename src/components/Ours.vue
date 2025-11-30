<template>
  <div id="main">
    <h1>关于我们</h1>
    <p class="intro">
      我们是一支由中学生组成的环保志愿者团队，致力于用技术传播绿色理念。<br>
      通过搭建这个网站，我们希望能唤起更多人对环境问题的关注，<br>
      让环保不再是口号，而是每个人生活中的小行动。
    </p>

    <div class="team">
      <h2>我们的成员</h2>
      <div class="member">
        <strong>刘晴</strong> - 前端开发 & 游戏设计<br>
        <span>热爱编程，擅长 Vue 和 CSS，负责网站页面与交互设计。</span>
      </div>
      <div class="member">
        <strong>谢春豪</strong> - 内容策划 & 环保知识整理<br>
        <span>环保小达人，负责题目设计、资料收集与内容审核。</span>
      </div>
    </div>

    <div class="mission">
      <h2>我们的使命</h2>
      <p>
        用年轻人喜欢的方式传播环保知识，让绿色生活变得有趣、易学、可参与。<br>
        我们相信，每一个小小的绿色行动，都是对地球最好的守护。
      </p>
    </div>

    <div class="contact">
      <h2>联系我们</h2>
      <p>
        如有建议或合作意向，欢迎通过邮箱联系我们：<br>
        <a href="mailto:greenearth@example.com">3348488810@qq.com</a>
      </p>
    </div>
  </div>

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

<style scoped>
#main {
  width: 1200px;
  margin: 40px auto;
  padding: 40px 50px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(46, 125, 50, .15);
  font-size: 20px;
  line-height: 1.8;
  color: #333;
}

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

.team,
.mission,
.contact {
  margin-top: 40px;
}

.team h2,
.mission h2,
.contact h2 {
  font-size: 30px;
  color: #388e3c;
  margin-bottom: 15px;
  border-left: 5px solid #66bb6a;
  padding-left: 10px;
}

.member {
  margin-bottom: 20px;
}

.member strong {
  font-size: 22px;
  color: #2e7d32;
}

.member span {
  display: block;
  margin-top: 5px;
  color: #555;
}

.contact a {
  color: #2e7d32;
  font-weight: bold;
  text-decoration: none;
}

.contact a:hover {
  text-decoration: underline;
}
</style>