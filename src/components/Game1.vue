<template>
  <div id="quiz-wrapper">
    <!-- 倒计时 -->
    <div id="time"></div>

    <h2 id="h2">环保知识竞答</h2>
    <h5 id="h5">注意：每一题仅可回答一次！</h5>

    <!-- 进度 -->
    <div id="progress">
      进度：<span id="progressText">1/10</span>
      <div id="progress-bar">
        <div id="progress-inner" style="width:10%"></div>
      </div>
    </div>

    <!-- 题目 -->
    <div id="questionContainer">
      <div id="questionText"></div>
      <div id="optionsContainer"></div>
    </div>

    <!-- 按钮 -->
    <div class="button-group">
      <button @click="nextQuestion" id="nextButton">下一题</button>
      <button @click="submitQuiz" id="submit">提交试卷</button>
    </div>

    <!-- 结果 -->
    <div id="results" style="display:none;">
      <h3>测试结果</h3>
      <div id="resultDetails"></div>
      <button @click="restartQuiz" id="restart">重新开始</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

/* ===== 数据 ===== */
const questions = [
  '我国目前实行的“限塑令”规定，零售场所不得免费提供哪种购物袋？',
  '地球一小时（Earth Hour）活动倡导人们在当地时间哪一天关灯一小时？',
  '全球变暖潜能值（GWP）最高的温室气体是？',
  '我国“双碳”目标中“碳中和”年份是？',
  '以下哪种出行方式百公里人均碳排放最低？',
  '中国生活垃圾分类制度把居民垃圾分为几类？',
  '全球淡水资源约占地表水总量的？',
  '以下哪项不是《京都议定书》规定的六种温室气体？',
  '生物多样性公约（CBD）缔约方大会每几年召开一次？',
  '以下哪种材料回收再生的能源节省率最高？'
]

const questionxz = [
  ['A.无纺布袋', 'B.塑料手提袋', 'C.纸袋', 'D.自带购物篮'],
  ['A.4 月 22 日', 'B.6 月 5 日', 'C.3 月最后一个周六', 'D.9 月 16 日'],
  ['A.CO₂', 'B.CH₄', 'C.N₂O', 'D.SF₆'],
  ['A.2030', 'B.2040', 'C.2050', 'D.2060'],
  ['A.汽油小轿车', 'B.飞机', 'C.高铁', 'D.柴油大巴'],
  ['A.2', 'B.3', 'C.4', 'D.5'],
  ['A.97 %', 'B.50 %', 'C.2.5 %', 'D.0.3 %'],
  ['A.CO₂', 'B.H₂O', 'C.CH₄', 'D.HFCs'],
  ['A.1', 'B.2', 'C.3', 'D.4'],
  ['A.钢铁', 'B.铝', 'C.玻璃', 'D.纸']
]

const answers = [
  'B 解析：2008 年限塑令针对的是厚度＜0.025 mm 的塑料手提袋。',
  'C 解析：2007 年起固定在 3 月最后一个周六 20:30–21:30',
  'D 解析：六氟化硫 GWP≈23500，是 CO₂ 的 2 万多倍',
  'D 解析：2020 年宣布努力争取 2060 年前实现碳中和。',
  'C 解析：高铁约 4 kg/100 km，飞机 1 人约 90 kg。',
  'C 解析：可回收、厨余、有害、其他四大类。',
  'C 解析：淡水仅占 2.5 %，其中 70 % 为冰川。',
  'B 解析：水蒸气未列入六种受控气体。',
  'B 解析：通常为两年一次，COP15 因疫情分两段举行。',
  'B 解析：再生铝可节省约 95 % 能源。'
]

let currentQuestion = 0
let score = 0
const userAnswers = []

/* ===== DOM 读写封装 ===== */
const $ = sel => document.querySelector(sel)
const $$ = sel => document.querySelectorAll(sel)

/* ===== 核心函数 ===== */
function showQuestion (index) {
  $('#questionText').textContent = `${index + 1}. ${questions[index]}`
  $('#optionsContainer').innerHTML = ''
  questionxz[index].forEach((opt, i) => {
    $('#optionsContainer').insertAdjacentHTML('beforeend', `
      <label>
        <input type="radio" value="${String.fromCharCode(65 + i)}" name="question" />
        ${opt}
      </label><br>
    `)
  })
  $('#progressText').textContent = `${index + 1}/${questions.length}`
  $('#progress-inner').style.width = `${((index + 1) / questions.length) * 100}%`
}

function checkAnswer () {
  const checked = document.querySelector('input[name="question"]:checked')
  if (!checked) return null
  return checked.value
}

function nextQuestion () {
  const ans = checkAnswer()
  if (ans === null) return alert('请选择一个选项！')
  if (ans === answers[currentQuestion][0]) score += 10
  userAnswers[currentQuestion] = ans

  if (currentQuestion < questions.length - 1) {
    currentQuestion++
    showQuestion(currentQuestion)
  } else {
    alert('已经到达最后一题！')
  }
}

function submitQuiz () {
  if (checkAnswer() === null) return alert('请选择一个选项！')
  localStorage.setItem('quizScore', score)
  $('#time').textContent = '已提交'
  $('#time').style.color = 'green'
  showResults()
}

function showResults () {
  $('#results').style.display = 'block'
  $('#resultDetails').innerHTML = questions.map((_, i) => `
    <p>
      <strong>第${i + 1}题</strong><br>
      你的答案：${userAnswers[i] || '未回答'}<br>
      正确答案：${answers[i]}
    </p>
  `).join('')
}

function restartQuiz () {
  currentQuestion = 0
  score = 0
  userAnswers.length = 0
  $('#time').textContent = ''
  $('#time').style.color = 'red'
  $('#results').style.display = 'none'
  showQuestion(currentQuestion)
}

/* ===== 倒计时 ===== */
let timeID
function startTimer () {
  const end = Date.now() + 5 * 60 * 1000
  timeID = setInterval(() => {
    const left = end - Date.now()
    if (left <= 0) {
      clearInterval(timeID)
      $('#time').textContent = '时间到，已自动交卷！'
      $('#time').style.color = 'red'
      $('#submit').disabled = true
      localStorage.setItem('quizScore', score)
      alert(`时间到，已自动交卷！你的得分是：${score}`)
      showResults()
      return
    }
    const m = Math.floor(left / 60000)
    const s = Math.floor((left % 60000) / 1000)
    $('#time').textContent = `离测试结束还剩${m}分${s}秒`
  }, 1000)
}

/* ===== 挂载后初始化 ===== */
onMounted(() => {
  showQuestion(currentQuestion)
  startTimer()
})
</script>
<style>
/* 主容器 */
#quiz-wrapper {
	width: 100%;
	max-width: 640px;
	background: var(--card);
	border-radius: var(--radius);
	box-shadow: var(--shadow);
	padding: 40px 50px 50px;
	position: relative;
}

/* 倒计时 */
#time {
	position: absolute;
	top: 150px;
	right: 25px;
	background: linear-gradient(135deg, #ff416c, #ff4b2b);
	color: #fff;
	padding: 8px 18px;
	border-radius: 20px;
	font-size: 18px;
	font-weight: 600;
	letter-spacing: .5px;
}

/* 标题 */
#h2 {
	font-size: 30px;
	text-align: center;
	color: var(--primary-dark);
}

#h5 {
	text-align: center;
	margin-top: 100px;
	margin-left: -150px;
	color: red;
	font-weight: 400;
}

/* 进度条 */
#progress {
	margin-bottom: 30px;
	font-size: 15px;
	color: #555;
}

#progress-bar {
	height: 10px;
	background: #e0e0e0;
	border-radius: 5px;
	overflow: hidden;
	margin-top: 8px;
}

#progress-inner {
	height: 100%;
	background: linear-gradient(90deg, #56ccf2, var(--primary));
	width: 0%;
	transition: width .4s;
}

/* 题目卡片 */
#questionContainer {
	background: #fafbfc;
	border-radius: var(--radius);
	padding: 25px 30px;
	margin-bottom: 30px;
	box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .05);
}

#questionText {
	font-size: 20px;
	margin-bottom: 20px;
	line-height: 1.5;
}

/* 单选按钮美化 */
#optionsContainer label {
	display: flex;
	align-items: center;
	padding: 12px 16px;
	margin-bottom: 10px;
	border-radius: 8px;
	border: 2px solid transparent;
	background: #fff;
	cursor: pointer;
	transition: var(--transition);
}

#optionsContainer label:hover {
	border-color: var(--primary);
	transform: translateY(-2px);
}

#optionsContainer input[type="radio"] {
	margin-right: 12px;
	accent-color: var(--primary);
	transform: scale(1.2);
}

/* 按钮组 */
.button-group {
	display: flex;
	gap: 15px;
	justify-content: center;
}

#button {
	background: var(--primary);
	color: #fff;
	border: none;
	padding: 12px 28px;
	margin-top: 480px;
	border-radius: 30px;
	font-size: 16px;
	cursor: pointer;
	transition: var(--transition);
	box-shadow: 0 4px 10px rgba(0, 123, 255, .25);
}

#button:hover {
	background: var(--primary-dark);
	box-shadow: 0 6px 18px rgba(0, 123, 255, .35);
}

#button:disabled {
	background: #aaa;
	box-shadow: none;
	cursor: not-allowed;
}

/* 结果页 */
#results {
	margin-top: 30px;
}

#results h3 {
	text-align: center;
	color: var(--correct);
	margin-bottom: 20px;
}

#resultDetails p {
	background: #f1f9ff;
	border-left: 4px solid var(--primary);
	padding: 15px 18px;
	margin: 12px 0;
	border-radius: 6px;
}

#resultDetails .correct {
	border-left-color: var(--correct);
	background: #e7f9ee;
}

#resultDetails .wrong {
	border-left-color: var(--wrong);
	background: #ffecec;
}

#resultDetails .miss {
	border-left-color: #ffb142;
	background: #fff8e1;
}

/* 响应式 */
@media (max-width: 600px) {
	#quiz-wrapper {
		padding: 30px 20px 40px;
	}

    #h2 {
    	font-size: 24px;
    }

    #time {
		font-size: 16px;
		padding: 6px 14px;
	}
}
</style>