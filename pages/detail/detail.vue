<template>
	<view class="detail">
		<up-navbar title="" :auto-back="true" left-icon-color="#fff" bg-color="#00000000"></up-navbar>
		<view class="bg-container">
			<image :src="details.dt.img" mode="aspectFill"></image>
			<view class="content">
				<view class="top">
					<view class="title">
						<view class="tit">
							{{details.dt.title}}
						</view>
						<up-tag text="5A级景区" size="mini" shape="circle"></up-tag>
					</view>
					<view class="info-item">
						<text>景区介绍：</text>
						<view class="ins">
							{{details.dt.introduce}}
						</view>
					</view>
					<view class="info-item">
						<text>开放时间：</text>
						<view class="ins">
							{{details.dt.times}}
						</view>
					</view>
				</view>
				<view class="bottom">
					<view class="tit" style="margin-bottom: 10rpx;">
						游玩推荐
					</view>
					<view class="projects">
						<view class="pro-item" v-for="item in projectList" :key="item.id" @click="goLine(item)">
							<view class="pro-image">
								<image :src="item.url" mode="aspectFill"></image>
							</view>
							<view class="pro-bottom">
								<text style="font-weight: 600">{{item.title}}</text>
								<view class="desc">
									<up-icon name="map" color="#9c9c9c" size="16"></up-icon>
									<text> {{item.desc}}</text>
								</view>
								<view class="tag">
									{{item.tag}}
								</view>
							</view>

						</view>
					</view>
				</view>

			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		onLoad
	} from '@dcloudio/uni-app'
	import {
		ref,
		reactive
	} from 'vue'
	import {
		detailProject
	} from '../../api/api'

	const details = reactive({
		dt: {}
	})
	const projectList = ref([])

	onLoad((opt) => {
		const itemStr = decodeURIComponent(opt.item)
		const item = JSON.parse(itemStr)
		details.dt = item
		console.log(item)
		detailProject().then((res) => {
			projectList.value = res
		})
	})

	const goLine = (item) => {
		uni.navigateTo({
			url: `/pages/line/line?id=${item.id}`
		})
	}
</script>

<style lang="scss" scoped>
	.detail {
		background-color: #f5f5f5;

		.bg-container {
			width: 100%;
			height: 600rpx;

			image {
				width: 100% !important;
				height: 100% !important;
			}

			.content {
				width: 100%;
				height: 700rpx;
				margin-top: -40rpx;
				background-color: #fff;
				padding: 35rpx 30rpx;
				box-sizing: border-box;
				border-radius: 30rpx 30rpx 0 0;
				position: relative;
				z-index: 9;
			}

			.title {
				display: flex;
				align-items: center;
				margin-bottom: 24rpx;
			}

			.tit {
				font-weight: 600;
				font-size: 34rpx;
				margin-right: 10rpx;
			}

			.info-item {
				margin-bottom: 30rpx;

				text {
					font-weight: 600;
					font-size: 28rpx;
				}

				.ins {
					font-size: 26rpx;
					color: gray;
				}
			}

			.projects {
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
					}

					.pro-bottom {
						padding: 20rpx 16rpx;
					}

					.desc {
						display: flex;
						align-items: center;
						margin-top: 10rpx;

						text {
							font-size: 26rpx;
							color: gray;
						}
					}

					.tag {
						position: absolute;
						top: 0;
						left: 0;
						border-top-left-radius: 20rpx;
						border-bottom-right-radius: 20rpx;
						background-color: deeppink;
						color: #fff;
						text-align: center;
						font-size: 22rpx;
						padding: 5rpx 20rpx;
					}
				}
			}
		}
	}
</style>