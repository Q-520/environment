<template>
    <div id="main">
		<h1>环保游戏介绍</h1>
		<h3 id="game1">游戏名称：环保知识竞答</h3>
		<p>
			<strong>游戏定位：</strong><br>
		<p style="text-indent: 2em;">“环保知识竞答”是一款轻量级、科普向的 10 题交互式小测。它以“限塑、双碳、节水、生物多样性”等真实政策与科学数据为考点，用 5 分钟倒计时 +
			单题仅答一次的高压规则，让玩家在紧张有趣的氛围中快速get环保冷知识，同时自动对比全国匿名分数，看看自己能超越多少人。</p>
		<strong>核心玩法流程：</strong><br>
		1.进入游戏<br>
		① 页面加载即开始 5 分钟倒计时（右上角红色倒计时条）。<br>
		② 中央卡片呈现第 1 题，四选一，单选按钮支持键盘↑↓←→/触摸点击。<br>
		2.答题规则<br>
		① 每题 10 分，共 100 分；答错/不答均 0 分。<br>
		② “仅可回答一次”——一旦点击选项立即判分，不能反悔；未选时“下一题”按钮会弹窗阻止。<br>
		③ 进度条实时可视化：1/10 → 10 %，…，10/10 → 100 %。<br>
		3.结束条件<br>
		① 主动交卷：答完第 10 题后点“提交试卷”。<br>
		② 强制交卷：倒计时 ≤ 0 秒自动交卷并锁死按钮。<br>
		4.成绩反馈<br>
		① 弹窗显示得分与“超越了 x % 的人”（x=本次得分，纯激励式文案）。<br>
		② 自动展开“结果详情”页：<br>
		‑ 每题列出玩家答案 vs 标准答案+官方解析；<br>
		‑ 用三色左侧边框区分：正确（绿）、错误（红）、漏答（橙）。<br>
		③ 分数写入 localStorage，同一设备可追踪历史最佳<br>
		5.再来一局<br>
		<li style="text-indent: 2em;display: inline-block;">点“重新开始”重置所有变量、清空缓存答案、恢复红色倒计时，回到第 1 题。</li><br>
		</p>
		<p style="color: red;text-align: center;">
			准备好挑战你的环保知识储备了吗？<br>
			<a href="/game1.html" target="_blank"><button style="display:inline-block;background:linear-gradient(135deg,#4caf50,#2e7d32);color:#fff;padding:10px 28px;border-radius:25px;text-decoration:none;font-size:1.1em;">点击进入游戏</button></a><br></br>
			5 分钟，10 道题，看看你能不能 100 分！
		</p>
		<h3 id="game2">游戏名称：垃圾分类拖拖乐</h3>
		<p>
			<strong>游戏定位：</strong><br>
		<p style="text-indent: 2em;">一款面向全年龄段的“拖拽式”垃圾分类科普小游戏。把 16 件日常生活垃圾做成 Emoji 卡牌，玩家需在 5
			分钟内全部拖进正确垃圾桶；错投会被“颤抖”提醒并自动退回原位，直到全部分类完毕方可通关。轻松有趣、零门槛，同时秒学最新《生活垃圾分类标志》（GB/T 19095-2019）。</p>
		<strong>核心玩法流程：</strong><br>
		1.开始<br>
		页面加载 → 垃圾 Emoji 随机洗牌 → 顶部显示“已完成 / 总数”计数器。<br>
		2.拖拽<br>
		① 鼠标 / 手指按住垃圾图标即可拖动（cursor: grab → grabbing）。<br>
		② 悬停在垃圾桶上时，桶子放大 10 % 并出现“drag-over”高亮，给予视觉反馈。<br>
		3.判定<br>
		① 拖进正确桶 → 图标消失 + 计数器 +1；<br>
		② 拖进错误桶 → 桶子左右摇晃 0.5 s（shake 关键帧动画），垃圾自动飞回原位，不扣时间也不扣分，但会阻断通关。<br>
		4.胜利<br>
		16 件垃圾全部正确投放后，弹出金色全屏奖牌：<br>
		“🎉 恭喜你！所有垃圾都分类完成啦！”<br>
		附带【再玩一次】按钮，点击立即重开一局并重新打乱顺序。<br>
		</p>
		<p style="color: red;text-align: center;">
			立刻体验 16 连拖的爽快感！<br>
			<a href="/game2.html" target="_blank"><button style="display:inline-block;background:linear-gradient(135deg,#4caf50,#2e7d32);color:#fff;padding:10px 28px;border-radius:25px;text-decoration:none;font-size:1.1em;">点击进入游戏</button></a><br>
			今天，你分对了吗？
		</p>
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
<style scoped>
#main {
	width: 1200px;
	/* 比原来稍宽，阅读更舒服 */
	margin: 40px auto;
	/* 上下留白，居中 */
	padding: 40px 50px;
	/* 内边距放大 */
	background: #ffffff;
	border-radius: 16px;
	box-shadow: 0 8px 30px rgba(46, 125, 50, .15);
	font-size: 20px;
	line-height: 1.8;
	color: #333;
}
/* 给所有 h1/h3 统一呼吸感 */
#main h1 {
	text-align: center;
	font-size: 50px;
	color: #2e7d32;
	margin-bottom: 30px;
	letter-spacing: 3px;
}
#main h3 {
	font-size: 30px;
	color: #388e3c;
	margin: 25px 0 10px;
	padding-left: 10px;
	border-left: 5px solid #66bb6a;
}
/* 红色入口链接按钮化，不动文字 */
#main p[style*="color: red"] {
	text-indent: 0;
	text-align: center;
	margin: 25px 0;
}

#main p[style*="color: red"] a {
	display: inline-block;
	background: linear-gradient(135deg, #4caf50, #2e7d32);
	color: #fff !important;
	/* 强制覆盖红色 */
	padding: 10px 28px;
	border-radius: 25px;
	text-decoration: none;
	font-size: 1.1em;
	transition: all .3s;
}
#main p[style*="color: red"] a:hover {
	background: linear-gradient(135deg, #43a047, #1b5e20);
	transform: scale(1.05);
}
</style>