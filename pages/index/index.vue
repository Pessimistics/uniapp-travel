<template>
	<view class="content">
		<up-search placeholder="请输入" bg-color="#e3e3e3" v-model="keyword"></up-search>
		<up-swiper :list="swiperList" key-name="image" :showTitle="true" indicator indicatorMode="line" circular
			:autoplay="true" radius="8" height="160"></up-swiper>
		<up-notice-bar text="这就累了？试试这个。我嘞个豆这是什么真好喝"></up-notice-bar>
		<view class="list">
			<up-waterfall v-model="flowList" columns="2">
				<template v-slot:left="{leftList}">
					<view v-for="(item,index) in leftList" :key="index" @click="goToDetail(item)">
						<WaterItem :item="item" :index="index" />
					</view>
				</template>
				<template v-slot:right="{rightList}">
					<view v-for="(item,index) in rightList" :key="index" @click="goToDetail(item)">>
						<WaterItem :item="item" :index="index" />
					</view>
				</template>
			</up-waterfall>
		</view>
		<view v-if="showTopBtn" class="top" @click="handleTop">
			<up-icon name="arrow-upward" color="#fff" size="36"></up-icon>
		</view>
	</view>
</template>

<script setup>
	import {
		getBanner,
		getHomeList
	} from '../../api/api.js';
	import {
		onLoad,
		onReachBottom,
		onPageScroll
	} from '@dcloudio/uni-app'
	import {
		ref,
		reactive
	} from 'vue';
	import WaterItem from './WaterItem.vue';

	const keyword = ref('')
	const swiperList = ref([])
	const flowList = ref([])
	const showTopBtn = ref(false)

	onLoad(() => {
		getBanner().then((res) => {
			swiperList.value = res.bannerList
		})
		getHomeList().then((res) => {
			flowList.value = res
		})
	})
	onReachBottom(() => {
		// 模拟触底后请求数据
		setTimeout(() => {
			addRandomData()

		}, 1000)
	})
	
	const goToDetail = (item) => {
		const can = JSON.stringify(item)
		uni.navigateTo({
			url:`/pages/detail/detail?item=${encodeURIComponent(can)}`,
		})
		
	}
	// 模拟后端返回的数据
	const addRandomData = () => {
		for (let i = 0; i < 10; i++) {
			let index = uni.$u.random(0, flowList.value.length - 1)
			let item = JSON.parse(JSON.stringify(flowList.value[index]))
			item.id = uni.$u.guid()
			flowList.value.push(item)
		}
	}
	onPageScroll((e) => {
		showTopBtn.value = e.scrollTop > 600
	})
	const handleTop = () => {
		uni.pageScrollTo({
			scrollTop: 0,
			duration: 300
		})
	}
</script>

<style>
	page {
		background: rgba(240, 240, 240);
	}
</style>
<style lang="scss" scoped>
	.content {
		padding: 20rpx 20rpx;
		position: relative;
	}

	.list {
		margin: 30rpx 0;
	}

	.top {
		display: flex;
		align-items: center;
		justify-content: center;
		position: fixed;
		bottom: 36rpx;
		right: 36rpx;
		background-color: rgba(0, 0, 0, 0.5);
		padding: 16rpx;
		border-radius: 50rpx;
	}
</style>