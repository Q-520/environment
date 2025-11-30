<template>
    <h1 class="game-title">🗑️ 垃圾分类拖拖乐</h1>
		<div class="game-info">
			将所有垃圾拖拽到正确的垃圾桶中！<br>
			错误分类的垃圾会回到原位，垃圾桶会颤抖提示错误哦~
		</div>

		<div class="trash-area" id="trashArea">
			<!-- 垃圾项目将通过JavaScript动态生成 -->
		</div>

		<div class="bins-area">
			<div class="bin-container">
				<div class="bin recycle-bin" data-type="recycle">
					♻️
				</div>
				<div class="bin-label">可回收垃圾</div>
			</div>
			<div class="bin-container">
				<div class="bin kitchen-bin" data-type="kitchen">
					🥬
				</div>
				<div class="bin-label">厨余垃圾</div>
			</div>
			<div class="bin-container">
				<div class="bin harmful-bin" data-type="harmful">
					☠️
				</div>
				<div class="bin-label">有害垃圾</div>
			</div>
			<div class="bin-container">
				<div class="bin other-bin" data-type="other">
					🗑️
				</div>
				<div class="bin-label">其他垃圾</div>
			</div>
		</div>

		<div class="score-board">
			已完成: <span id="completed">0</span> / <span id="total">0</span>
		</div>

		<div class="completion-message" id="completionMessage">
			🎉 恭喜你！<br>所有垃圾都分类完成啦！
			<br>
			<button class="restart-btn" @click="restart">再玩一次</button>
		</div>
</template>
<script setup>
import { onMounted } from 'vue'

// 垃圾数据
		const trashData = [{
				id: 1,
				name: '塑料瓶',
				type: 'recycle',
				emoji: '🍼'
			},
			{
				id: 2,
				name: '报纸',
				type: 'recycle',
				emoji: '📰'
			},
			{
				id: 3,
				name: '玻璃瓶',
				type: 'recycle',
				emoji: '🍾'
			},
			{
				id: 4,
				name: '易拉罐',
				type: 'recycle',
				emoji: '🥤'
			},
			{
				id: 5,
				name: '苹果核',
				type: 'kitchen',
				emoji: '🍎'
			},
			{
				id: 6,
				name: '香蕉皮',
				type: 'kitchen',
				emoji: '🍌'
			},
			{
				id: 7,
				name: '剩饭',
				type: 'kitchen',
				emoji: '🍚'
			},
			{
				id: 8,
				name: '菜叶',
				type: 'kitchen',
				emoji: '🥬'
			},
			{
				id: 9,
				name: '电池',
				type: 'harmful',
				emoji: '🔋'
			},
			{
				id: 10,
				name: '灯泡',
				type: 'harmful',
				emoji: '💡'
			},
			{
				id: 11,
				name: '药品',
				type: 'harmful',
				emoji: '💊'
			},
			{
				id: 12,
				name: '化妆品',
				type: 'harmful',
				emoji: '💄'
			},
			{
				id: 13,
				name: '纸巾',
				type: 'other',
				emoji: '🧻'
			},
			{
				id: 14,
				name: '烟蒂',
				type: 'other',
				emoji: '🚬'
			},
			{
				id: 15,
				name: '陶瓷',
				type: 'other',
				emoji: '🏺'
			},
			{
				id: 16,
				name: '灰尘',
				type: 'other',
				emoji: '🌫️'
			}
		];
	
		let completedCount = 0
let draggedElement = null
let originalPosition = null

// ===== DOM 读写封装 =====
const $ = sel => document.querySelector(sel)

// ===== 核心逻辑 =====
function initGame () {
  // 1. 随机打乱
  const shuffled = [...trashData].sort(() => Math.random() - 0.5)

  // 2. 清空旧节点
  const trashArea = $('#trashArea')
  trashArea.innerHTML = ''

  // 3. 生成垃圾节点
  shuffled.forEach(trash => {
    const div = document.createElement('div')
    div.className = 'trash-item'
    div.draggable = true
    div.dataset.type = trash.type
    div.dataset.id = trash.id
    div.innerHTML = `<div style="font-size:40px;text-align:center;line-height:80px">${trash.emoji}</div>`
    div.title = trash.name

    div.addEventListener('dragstart', handleDragStart)
    div.addEventListener('dragend', handleDragEnd)

    trashArea.appendChild(div)
  })

  // 4. 重置计数
  completedCount = 0
  $('#completed').textContent = 0
  $('#total').textContent = trashData.length
  $('#completionMessage').style.display = 'none'

  // 5. 给垃圾桶绑定事件（只需一次）
  document.querySelectorAll('.bin').forEach(bin => {
    bin.addEventListener('dragover', handleDragOver)
    bin.addEventListener('drop', handleDrop)
    bin.addEventListener('dragleave', handleDragLeave)
  })
}

// ===== 拖拽处理 =====
function handleDragStart (e) {
  draggedElement = e.target
  originalPosition = {
    parent: draggedElement.parentNode,
    nextSibling: draggedElement.nextSibling
  }
  e.target.classList.add('dragging')
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/html', e.target.outerHTML)
}

function handleDragEnd (e) {
  e.target.classList.remove('dragging')
}

function handleDragOver (e) {
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
  e.currentTarget.classList.add('drag-over')
}

function handleDragLeave (e) {
  e.currentTarget.classList.remove('drag-over')
}

function handleDrop (e) {
  e.stopPropagation()
  const bin = e.currentTarget
  bin.classList.remove('drag-over')

  const binType = bin.dataset.type
  const trashType = draggedElement.dataset.type

  if (binType === trashType) {
    // 正确
    draggedElement.style.display = 'none'
    completedCount++
    $('#completed').textContent = completedCount

    if (completedCount === trashData.length) {
      setTimeout(() => {
        $('#completionMessage').style.display = 'block'
      }, 500)
    }
  } else {
    // 错误
    bin.classList.add('bin-shake')
    setTimeout(() => bin.classList.remove('bin-shake'), 500)

    // 退回原位
    const { parent, nextSibling } = originalPosition
    if (nextSibling) parent.insertBefore(draggedElement, nextSibling)
    else parent.appendChild(draggedElement)
  }
}

// ===== 再玩一次 =====
function restart () {
  initGame()
}

// ===== 挂载完再初始化 =====
onMounted(() => {
  initGame()
})
</script>
<style>
* {
				margin: 0;
				padding: 0;
				box-sizing: border-box;
			}

			body {
				font-family: 'Microsoft YaHei', sans-serif;
				background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
				min-height: 100vh;
				display: flex;
				flex-direction: column;
				align-items: center;
				padding: 20px;
			}

			.game-title {
				color: white;
				font-size: 2.5em;
				margin-bottom: 20px;
				text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
			}

			.game-info {
				color: white;
				font-size: 1.2em;
				margin-bottom: 20px;
				text-align: center;
			}

			.trash-area {
				display: flex;
				flex-wrap: wrap;
				justify-content: center;
				gap: 15px;
				margin-bottom: 40px;
				min-height: 200px;
				padding: 20px;
				background: rgba(255, 255, 255, 0.1);
				border-radius: 15px;
				backdrop-filter: blur(10px);
				max-width: 800px;
			}

			.trash-item {
				width: 80px;
				height: 80px;
				cursor: grab;
				transition: transform 0.2s;
				border-radius: 10px;
				box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
			}

			.trash-item:hover {
				transform: scale(1.1);
			}

			.trash-item:active {
				cursor: grabbing;
			}

			.trash-item.dragging {
				opacity: 0.5;
				transform: scale(1.2);
			}

			.bins-area {
				display: flex;
				gap: 30px;
				justify-content: center;
				margin-bottom: 30px;
			}

			.bin-container {
				text-align: center;
			}

			.bin {
				width: 120px;
				height: 150px;
				border-radius: 15px;
				display: flex;
				align-items: center;
				justify-content: center;
				color: white;
				font-weight: bold;
				font-size: 1.1em;
				box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
				transition: transform 0.2s;
				position: relative;
				overflow: hidden;
			}

			.bin:hover {
				transform: translateY(-5px);
			}

			.bin.drag-over {
				transform: scale(1.1);
				box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
			}

			.bin-shake {
				animation: shake 0.5s ease-in-out;
			}

			@keyframes shake {

				0%,
				100% {
					transform: translateX(0);
				}

				25% {
					transform: translateX(-10px) rotate(-2deg);
				}

				75% {
					transform: translateX(10px) rotate(2deg);
				}
			}

			.recycle-bin {
				background: linear-gradient(135deg, #2196F3, #21CBF3);
			}

			.kitchen-bin {
				background: linear-gradient(135deg, #4CAF50, #8BC34A);
			}

			.harmful-bin {
				background: linear-gradient(135deg, #f44336, #ff9800);
			}

			.other-bin {
				background: linear-gradient(135deg, #9E9E9E, #607D8B);
			}

			.bin-label {
				color: white;
				margin-top: 10px;
				font-size: 1em;
				font-weight: bold;
			}

			.score-board {
				background: rgba(255, 255, 255, 0.9);
				padding: 15px 30px;
				border-radius: 25px;
				box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
				font-size: 1.2em;
				font-weight: bold;
				color: #333;
			}

			.completion-message {
				position: fixed;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				background: linear-gradient(135deg, #FFD700, #FFA000);
				color: white;
				padding: 30px 50px;
				border-radius: 20px;
				font-size: 2em;
				font-weight: bold;
				box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
				display: none;
				z-index: 1000;
				text-align: center;
			}

			.restart-btn {
				background: white;
				color: #FFA000;
				border: none;
				padding: 10px 20px;
				border-radius: 25px;
				font-size: 0.6em;
				margin-top: 15px;
				cursor: pointer;
				font-weight: bold;
			}

			.restart-btn:hover {
				background: #f0f0f0;
			}
</style>