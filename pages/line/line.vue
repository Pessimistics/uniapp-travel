<template>
	<view class="line">
		<view class="map-box">
			<map v-if="details.location" :markers="details.markers" style="width: 100%; height: 900rpx;"
				:show-scale="true" :latitude="details.location[0]" :longitude="details.location[1]"></map>
		</view>
		<view class="info">
			<view class="title">
				当前游玩项目: {{details.title}}
			</view>
			<view class="stars">
				<text>项目推荐: </text>
				<up-rate :count="5" v-model="details.count"></up-rate>
			</view>
			<view class="scroll-view">
				<up-scroll-list :indicator="true" indicatorColor="#fff0f0" indicatorActiveColor="#f56c6c">
					<view class="item" v-for="item in details.other" :key="item.id">
						<image :src="item.url" mode="aspectFill" class="img"></image>
						<view class="title">
							{{item.name}}
						</view>
					</view>
				</up-scroll-list>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		onLoad
	} from '@dcloudio/uni-app'
	import {
		projectInfo
	} from '../../api/api';
	import {
		ref,
		reactive
	} from 'vue';

	const details = ref({})

	onLoad((opt) => {
		projectInfo({
			id: opt.id
		}).then((res) => {
			details.value = res
		})
	})
</script>

<style lang="scss" scoped>
	.info {
		padding: 20rpx;

		.title {
			font-size: 34rpx;
			font-weight: 600;
			color: #333;

		}

		.stars {
			font-size: 28rpx;
			margin: 20rpx 0 40rpx;
			display: flex;
		}

		.item {
			margin-right: 20rpx;
			text-align: center;

			.title {
				font-size: 28rpx;
			}
		}

		.img {
			width: 320rpx;
			height: 200rpx;
			border-radius: 14rpx;

		}

	}
</style>