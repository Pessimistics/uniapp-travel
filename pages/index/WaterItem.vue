<template>
	<view class="list-item">
		<up-lazy-load 
			threshold="-220" 
			:image="item.img" 
			border-radius="10" 
			:index="index">
		</up-lazy-load>
		
		<view class="item-title">
			{{ item.title }}
		</view>
		
		<view class="item-date">
			{{ item.times }}
		</view>
		
		<!-- 标签 -->
		<view class="tags" v-if="item.tag && item.tag.length > 0">
			<view class="tag1" v-if="item.tag[0]">
				{{ item.tag[0] }}
			</view>
			<view class="tag2" v-if="item.tag[1]">
				{{ item.tag[1] }}
			</view>
		</view>
		
		<!-- 推荐 -->
		<view v-if="item.dot" class="dot">
			{{ item.isDot }}
		</view>
	</view>
</template>

<script setup>
// 正确的 props 定义
defineProps({
  item: {
    type: Object,
    required: true,
    default: () => ({}) // 提供默认值
  },
  index: {
    type: Number,
    required: true,
    default: 0
  }
})
</script>

<style lang="scss">
	.list-item {
		margin: 10rpx 10rpx 10rpx 0;
		background-color: #fff;
		border-radius: 8rpx;
		padding: 16rpx;
		position: relative;

		.item-title {
			font-size: 30rpx;
			margin-top: 10rpx;
			color: #303133;
		}

		.item-date {
			font-size: 24rpx;
			margin-top: 10rpx;
			color: #777;
		}

		.tags {
			display: flex;
			margin-top: 10rpx;

			view {
				display: flex;
				align-items: center;
				border-radius: 50rpx;
				font-size: 22rpx;
				padding: 8rpx 16rpx;
			}

			.tag1 {
				border: 1rpx solid orange;
				color: orange;
				margin-right: 10rpx;
			}

			.tag2 {
				color: royalblue;
				border: 1rpx solid royalblue;
			}
		}

		.dot {
			position: absolute;
			top: 20rpx;
			right: 20rpx;
			font-size: 24rpx;
			color: #fff;
			line-height: 32rpx;
			text-align: center;
			background-color: red;
			border-radius: 8rpx;
			padding: 4rpx 10rpx;
		}
	}
</style>