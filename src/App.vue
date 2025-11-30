<script setup>

</script>

<template>
	<div id="app">
		<div id="header">
			<div id="title">
				<a href="/">
					<img src="../public/earth.webp" id="img1" />
				</a>
				<a href="/" id="text">保护环境,从我做起</a>
			</div>
			<div id="img2">
				<a href="https://www.mee.gov.cn/" target="_blank" rel="noopener">
					<img src="../public/header1.png"/>
				</a>
			</div>
			<div id="img3">
				<a href="https://nnsa.mee.gov.cn/" target="_blank" rel="noopener">
					<img src="../public/header2.png" />
				</a>
			</div>
			<div id="img4">
				<a href="https://www.cenews.com.cn/index.html" target="_blank" rel="noopener">
					<img src="../public/header3.png" />
				</a>
			</div>
		</div>
		<div id="nav">
			<div id="navcontent">
				<router-link to="/sy" style="margin-left: 550px; margin-right:100px;" class="nav">首页</router-link>
				<router-link to="/kt" style="margin-right:100px;" class="nav">环保课堂</router-link>
				<router-link to="/yx" style="margin-right:100px;" class="nav">环保游戏</router-link>
				<router-link to="/ws" style="margin-right:100px;" class="nav">环保卫士</router-link>
				<router-link to="/bk" style="margin-right:100px;" class="nav">环保百科</router-link>
				<router-link to="/ours" class="nav">关于我们</router-link>
				<router-view></router-view>
			</div>
		</div>
	</div>
</template>
