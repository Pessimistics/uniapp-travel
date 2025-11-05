<template>
	<view class="like">
		<view class="pro-item" v-for="item in likes" :key="item.id">
			<view class="pro-image">
				<image :src="item.img" mode="aspectFill"></image>
			</view>
			<view class="pro-bottom">
				<text style="font-weight: 600">{{item.title}}</text>
				<view class="desc">
					{{item.introduce}}
				</view>
				<view class="tag">
					喜欢
				</view>
			</view>

		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive
	} from 'vue'
	import {
		onLoad
	} from '@dcloudio/uni-app'
	import {
		likeList
	} from '../../api/api'

	const likes = ref([])

	onLoad(() => {
		likeList().then((res) => {
			likes.value = res
			console.log(res)
		})
	})
</script>

<style lang="scss" scoped>
	.like {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;

		.pro-item {
			position: relative;
			display: flex;
			flex-direction: column;
			width: 48%;
			margin-bottom: 20rpx;
			border-radius: 20rpx 20rpx 0 0;
			overflow: hidden;
			box-shadow: 1px 2px 3px #e5e5e5;

			.pro-image {
				width: 100%;
				height: 200rpx;

				image {
					width: 100%;
					height: 100%;
				}
			}

			.pro-bottom {
				padding: 20rpx 16rpx;
			}

			.desc {
				display: -webkit-box;
				margin-top: 10rpx;
				overflow: hidden;
				text-overflow: ellipsis;
				-webkit-line-clamp: 2;
				-webkit-box-orient: vertical;
				font-size: 26rpx;
				color: gray;

			}

			.tag {
				position: absolute;
				right: 0;
				top: 0;
				border-top-right-radius: 20rpx;
				border-bottom-left-radius: 20rpx;
				background-color: deeppink;
				color: #fff;
				text-align: center;
				font-size: 22rpx;
				padding: 5rpx 20rpx;
			}
		}
	}
</style>