<template>
    <div id="main">
		<h1 class="text">PPT模板</h1>
		<div class="text-container">
			<div class="text-header">
				<button class="text-button" @click="openTab($event, 'all')">全部</button>
				<button class="text-button" @click="openTab($event, 'water')">水资源</button>
				<button class="text-button" @click="openTab($event, 'rubbish')">垃圾分类</button>
				<button class="text-button" @click="openTab($event, 'climate')">气候变化</button>
			</div>
			<div id="all" class="text-content">
				<h3>全部主题</h3>
				<strong>水资源</strong><br>
				<span style="padding-left:2em;">
					根据世界气象组织（WMO）和联合国教科文组织（UNESCO）的《INTERNATIONAL GLOSSARY OF
					HYDROLOGY》（国际水文学名词术语，第三版，2012年）中有关水资源的定义，水资源是指可资利用或有可能被利用的水源，这个水源应具有足够的数量和合适的质量，并满足某一地方在一段时间内具体利用的需求。根据全国科学技术名词审定委员会公布的水利科技名词（科学出版社，1997）中有关水资源的定义，水资源是指地球上具有一定数量和可用质量能从自然界获得补充并可资利用的水。<br><br>
				</span>
				<strong>垃圾分类</strong><br>
				<span style="padding-left:2em;">
					垃圾分类（Garbage classification），一般是指按一定规定或标准将垃圾分类投放、收集、运输和处理，从而转变成公共资源的一系列活动的总称。
					垃圾分类的目的是提高垃圾的资源价值和经济价值，减少垃圾处理量和处理设备的使用，降低处理成本，减少土地资源的消耗，具有社会、经济、生态等几方面的效益。
					垃圾在分类储存阶段属于公众的私有品，垃圾经公众分类投放后成为公众所在小区或社区的区域性公共资源，垃圾分类搬运到垃圾集中点或转运站后成为没有排除性的公共资源。从国内外各城市对生活垃圾分类的方法来看，大多都是根据垃圾的成分、产生量，结合本地垃圾的资源利用和处理方式等来进行分类的。<br><br>
				</span>
				<strong>气候变化</strong><br>
				<span style="padding-left:2em;">
					气候变化，是指气候平均状态随时间的变化，即气候平均状态和离差（距平）两者中的一个或两个一起出现了统计意义上的显著变化。离差值越大，表明气候变化的幅度越大，气候状态越不稳定。泛指各种时间尺度气候状态的变化。范围从最长的几十亿年到最短的年际变化。可分为地质时期气候变化、历史时期气候变化和现代气候变化。<br><br>
				</span>
				<iframe src="../public/水资源1.pdf"></iframe><br>
				<a href="../public/水资源1.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/水资源2.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/水资源2.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
				<iframe src="../public/水资源3.pdf" style="float: left;margin-top: -385px;margin-left: 800px;"></iframe><br>
				<a href="../public/水资源3.pdf" target="_blank" style="float: left;margin-top: -110px;margin-left: 800px;">📄
					放大查看</a>
				<iframe src="../public/垃圾分类1.pdf"></iframe><br>
				<a href="../public/垃圾分类1.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/垃圾分类2.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/垃圾分类2.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
				<iframe src="../public/垃圾分类3.pdf" style="float: left;margin-top: -385px;margin-left: 800px;"></iframe><br>
				<a href="../public/垃圾分类3.pdf" target="_blank" style="float: left;margin-top: -110px;margin-left: 800px;">📄
					放大查看</a>
				<iframe src="../public/垃圾分类4.pdf"></iframe><br>
				<a href="../public/垃圾分类4.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/垃圾分类5.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/垃圾分类5.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
				<iframe src="../public/气候变化1.pdf" style="float: left;margin-top: -385px;margin-left: 800px;"></iframe><br>
				<a href="../public/气候变化1.pdf" target="_blank" style="float: left;margin-top: -110px;margin-left: 800px;">📄
					放大查看</a>
				<iframe src="../public/气候变化2.pdf"></iframe><br>
				<a href="../public/气候变化2.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/气候变化3.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/气候变化3.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
				<iframe src="../public/气候变化4.pdf" style="float: left;margin-top: -385px;margin-left: 800px;"></iframe><br>
				<a href="../public/气候变化4.pdf" target="_blank" style="float: left;margin-top: -110px;margin-left: 800px;">📄
					放大查看</a>
				<iframe src="../public/气候变化5.pdf"></iframe><br>
				<a href="../public/气候变化5.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/气候变化6.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/气候变化6.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
			</div>
			<div id="water" class="text-content" style="display: none;">
				<h3>水资源</h3>
				<p style="text-indent: 2em;">
					根据世界气象组织（WMO）和联合国教科文组织（UNESCO）的《INTERNATIONAL GLOSSARY OF
					HYDROLOGY》（国际水文学名词术语，第三版，2012年）中有关水资源的定义，水资源是指可资利用或有可能被利用的水源，这个水源应具有足够的数量和合适的质量，并满足某一地方在一段时间内具体利用的需求。根据全国科学技术名词审定委员会公布的水利科技名词（科学出版社，1997）中有关水资源的定义，水资源是指地球上具有一定数量和可用质量能从自然界获得补充并可资利用的水。
				</p>
				<iframe src="../public/水资源1.pdf"></iframe><br>
				<a href="../public/水资源1.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/水资源2.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/水资源2.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
				<iframe src="../public/水资源3.pdf" style="float: left;margin-top: -385px;margin-left: 800px;"></iframe><br>
				<a href="../public/水资源3.pdf" target="_blank" style="float: left;margin-top: -110px;margin-left: 800px;">📄
					放大查看</a>
			</div>
			<div id="rubbish" class="text-content" style="display: none;">
				<h3>垃圾分类</h3>
				<p style="text-indent: 2em;">
					垃圾分类（Garbage classification），一般是指按一定规定或标准将垃圾分类投放、收集、运输和处理，从而转变成公共资源的一系列活动的总称。
					垃圾分类的目的是提高垃圾的资源价值和经济价值，减少垃圾处理量和处理设备的使用，降低处理成本，减少土地资源的消耗，具有社会、经济、生态等几方面的效益。
					垃圾在分类储存阶段属于公众的私有品，垃圾经公众分类投放后成为公众所在小区或社区的区域性公共资源，垃圾分类搬运到垃圾集中点或转运站后成为没有排除性的公共资源。从国内外各城市对生活垃圾分类的方法来看，大多都是根据垃圾的成分、产生量，结合本地垃圾的资源利用和处理方式等来进行分类的。
				</p>
				<iframe src="../public/垃圾分类1.pdf"></iframe><br>
				<a href="../public/垃圾分类1.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/垃圾分类2.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/垃圾分类2.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
				<iframe src="../public/垃圾分类3.pdf" style="float: left;margin-top: -385px;margin-left: 800px;"></iframe><br>
				<a href="../public/垃圾分类3.pdf" target="_blank" style="float: left;margin-top: -110px;margin-left: 800px;">📄
					放大查看</a>
				<iframe src="../public/垃圾分类4.pdf"></iframe><br>
				<a href="../public/垃圾分类4.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/垃圾分类5.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/垃圾分类5.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
			</div>
			<div id="climate" class="text-content" style="display: none;">
				<h3>气候变化</h3>
				<p style="text-indent: 2em;">
					气候变化，是指气候平均状态随时间的变化，即气候平均状态和离差（距平）两者中的一个或两个一起出现了统计意义上的显著变化。离差值越大，表明气候变化的幅度越大，气候状态越不稳定。泛指各种时间尺度气候状态的变化。范围从最长的几十亿年到最短的年际变化。可分为地质时期气候变化、历史时期气候变化和现代气候变化。
				</p>
				<iframe src="../public/气候变化1.pdf"></iframe><br>
				<a href="../public/气候变化1.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/气候变化2.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/气候变化2.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
				<iframe src="../public/气候变化3.pdf" style="float: left;margin-top: -385px;margin-left: 800px;"></iframe><br>
				<a href="../public/气候变化3.pdf" target="_blank" style="float: left;margin-top: -110px;margin-left: 800px;">📄
					放大查看</a>
				<iframe src="../public/气候变化4.pdf"></iframe><br>
				<a href="../public/气候变化4.pdf" target="_blank">📄 放大查看</a>
				<iframe src="../public/气候变化5.pdf" style="float: left;margin-top: -310px;margin-left: 400px;"></iframe><br>
				<a href="../public/气候变化5.pdf" target="_blank" style="float: left;margin-top: -70px;margin-left: 400px;">📄
					放大查看</a>
				<iframe src="../public/气候变化6.pdf" style="float: left;margin-top: -385px;margin-left: 800px;"></iframe><br>
				<a href="../public/气候变化6.pdf" target="_blank" style="float: left;margin-top: -110px;margin-left: 800px;">📄
					放大查看</a>
			</div>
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
<script setup>
function openTab(event, textName) {
	// 获取所有选项卡按钮，并移除“active”类
	var textButtons = document.getElementsByClassName("text-button");
	for (var i = 0; i < textButtons.length; i++) {
		textButtons[i].className = textButtons[i].className.replace(" active", "");
	}
	// 添加“active”类到当前点击的按钮
	event.currentTarget.className += " active";
	// 获取所有选项卡内容，并隐藏它们
	var textContents = document.getElementsByClassName("text-content");
	for (var i = 0; i < textContents.length; i++) {
		textContents[i].style.display = "none";
	}
	// 显示当前选中的选项卡内容
	document.getElementById(textName).style.display = "block";
}
</script>
<style scoped>
#main {
	background: #ffffff;
	border-radius: 16px;
	box-shadow: 0 8px 30px rgba(46, 125, 50, .15);
	padding: 50px 60px;
	margin: 40px auto 60px;
	width: 1200px;
	line-height: 1.8;
	font-size: 20px;
	color: #333;
}

/* 标题渐变 + 下划线动画 */
.text {
	text-align: center; 
	margin: auto;
	font-size: 50px;
	margin-bottom: 30px;
	background: linear-gradient(90deg, #2e7d32, #4caf50);
	-webkit-background-clip: text;
	background-clip: text;
	color: transparent;
	position: relative;
}

.text::after {
	content: '';
	position: absolute;
	left: 50%;
	bottom: -8px;
	width: 80px;
	height: 4px;
	background: #81c784;
	transform: translateX(-50%);
}

/* 选项卡按钮 */
.text-header {
	display: flex;
	justify-content: center;
	gap: 12px;
	margin-top: 80px;
	margin-bottom: 30px;
}

.text-button {
	border: none;
	background: transparent;
	font-size: 25px;
	font-weight: 500;
	padding: 8px 24px;
	cursor: pointer;
	position: relative;
	color: #555;
	transition: color .3s;
}

.text-button.active {
	color: #2e7d32;
}

.text-button::after {
	content: '';
	position: absolute;
	left: 0;
	bottom: 0;
	width: 0;
	height: 3px;
	background: #4caf50;
	border-radius: 2px;
	transition: width .3s;
}

.text-button.active::after {
	width: 100%;
}

/* 内容区段落 */
.text-content h3 {
	margin-bottom: 15px;
	font-size: 30px;
	color: #2e7d32;
}

.text-content p {
	margin-bottom: 25px;
	text-align: justify;
}

/* PDF 卡片统一风格 */
iframe {
	width: 30%;
	height: 300px;
	border: none;
	border-radius: 12px;
	box-shadow: 0 4px 16px rgba(0, 0, 0, .08);
	transition: transform .3s, box-shadow .3s;
}

iframe:hover {
	transform: translateY(-4px);
	box-shadow: 0 8px 24px rgba(0, 0, 0, .12);
}

a[href$=".pdf"] {
	display: inline-block;
	margin: 8px 0 24px;
	font-size: 25px;
	color: #2e7d32;
	font-weight: 500;
	transition: color .3s;
}

a[href$=".pdf"]:hover {
	color: #4caf50;
}
</style>