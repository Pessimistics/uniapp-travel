<template>
	<view class="content">
		<view class="top-box">
			<view class="action-box">
				<view class="checkin">
					<up-icon size="28" color="#fff" name="calendar"></up-icon>
					签到
				</view>
				<view class="right">
					<up-icon size="28" color="#fff" name="setting"></up-icon>
					<up-icon size="28" color="#fff" name="chat"></up-icon>
				</view>
			</view>
			<view class="info-card">
				<view class="user-info" @click="handleLogin">
					<template v-if="!userInfo.nickName">
						<up-image width="60" height="60" shape="circle"
							src="https://cdn.uviewui.com/uview/album/1.jpg"></up-image>
						<view class="nickName">
							注册 / 登录
						</view>
					</template>
					<template v-else>
						<up-image width="60" height="60" shape="circle" :src="userInfo.avatarUrl"></up-image>
						<view class="nickname">{{ userInfo.nickName }}</view>
					</template>
				</view>
				<view class="user-data">
					<view class="data-item">
						<view class="num">
							12
						</view>
						<view class="sub-title">
							点赞
						</view>
					</view>
					<view class="data-item">
						<view class="num">
							12
						</view>
						<view class="sub-title">
							喜欢
						</view>
					</view>
					<view class="data-item">
						<view class="num">
							12
						</view>
						<view class="sub-title">
							浏览
						</view>
					</view>
					<view class="data-item">
						<view class="num">
							12
						</view>
						<view class="sub-title">
							收藏
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="list-box">
			<view class="list">
				<uni-list>
					<uni-list-item clickable showArrow title="个人信息" :show-extra-icon="true"
						:extra-icon="{...extraIcon,type:'auth'}"></uni-list-item>
					<uni-list-item clickable showArrow title="我的购物车" :show-extra-icon="true"
						:extra-icon="{...extraIcon,type:'cart'}"></uni-list-item>
					<uni-list-item clickable showArrow title="用户反馈" :show-extra-icon="true"
						:extra-icon="{...extraIcon,type:'chatboxes'}"></uni-list-item>
					<uni-list-item clickable showArrow title="我的邮箱" :show-extra-icon="true"
						:extra-icon="{...extraIcon,type:'email'}"></uni-list-item>
					<uni-list-item clickable showArrow title="分享有礼" :show-extra-icon="true"
						:extra-icon="{...extraIcon,type:'gift'}"></uni-list-item>
				</uni-list>
			</view>
		</view>
		<up-popup :show="show" @close="handleClose" :safeAreaInsetBottom="false">
			<view class="popover">
				<view class="title">
					获取您的头像、昵称
				</view>
				<view class="flex">
					<view>
						获取用户头像：
					</view>
					<button class="avatar-wrapper" open-type="chooseAvatar" @chooseavatar="handleChooseAvatar">
						<image class="avatar" :src="userInfo.avatarUrl"></image>
					</button>
				</view>
				<view class="flex">
					<view>
						获取用户昵称：
					</view>
					<input type="nickname" @input="changeName" />
				</view>
				<button size="default" type="primary" @click="submit">确定</button>
			</view>
		</up-popup>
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
		login,
		getUserInfo
	} from '../../api/api'
	onLoad(async () => {
		if (!uni.getStorageSync('token')) {
			return
		}
		let _userInfo = null
		// 登录过但是没授权信息
		if (!uni.getStorageSync('userInfo')) {
			_userInfo = await getUserInfo()

		} else {
			_userInfo = JSON.parse(uni.getStorageSync('userInfo'))
		}
		const {
			avatarUrl,
			nickName
		} = _userInfo
		userInfo.avatarUrl = avatarUrl
		userInfo.nickName = nickName
	})
	const userInfo = reactive({
		nickName: '',
		avatarUrl: ''
	})
	const show = ref(false)
	const extraIcon = reactive({
		color: '#666666',
		size: 22
	})
	const handleChooseAvatar = (e) => {
		userInfo.avatarUrl = e.detail.avatarUrl
	}
	const changeName = (e) => {
		userInfo.nickName = e.detail.value
	}
	const handleLogin = () => {
		uni.showModal({
			title: '温馨提示',
			content: '授权微信登录后才能使用小程序',
			success() {
				uni.login({
					success: async (res) => {
						const {
							token
						} = await login(res.code)
						uni.setStorageSync('token', token)
						// 根据token获取用户信息
						const {
							avatarUrl,
							nickName
						} = await getUserInfo()
						userInfo.avatarUrl = avatarUrl
						userInfo.nickName = nickName
						show.value = true
					}
				})
			}
		})
	}

	const handleClose = () => {
		show.value = false
	}

	const submit = () => {
		show.value = false
		// 缓存用户信息
		uni.setStorageSync('userInfo', JSON.stringify(userInfo))
	}
</script>

<style lang="scss" scoped>
	.content {
		height: 100vh;
		background-color: #f5f5f5;

		.top-box {
			width: 100%;
			position: relative;
			z-index: 1;
			overflow: hidden;
			padding: 40rpx 20rpx 40rpx;
			box-sizing: border-box;

			.action-box {
				display: flex;
				justify-content: space-between;
				align-items: center;
				color: #fff;

				.checkin,
				.right {
					display: flex;
					align-items: center;

					.u-icon__icon {
						margin-right: 16rpx;
					}
				}
			}
		}

		.top-box::after {
			content: "";
			width: 140%;
			height: 400rpx;
			position: absolute;
			top: 0;
			left: -20%;
			border-radius: 0 0 50% 50%;
			background-color: pink;
			z-index: -1;
		}

		.info-card {
			box-sizing: border-box;
			height: 280rpx;
			padding: 30rpx;
			margin-top: 35rpx;
			background-color: #fff;
			border-radius: 10rpx;
			box-shadow: 1px 10rpx 20rpx #ececec;

			.user-info {
				display: flex;
				align-items: center;
				gap: 16rpx;

				.nickname {
					font-weight: 600;
				}
			}

			.user-data {
				display: flex;
				justify-content: space-around;
				margin-top: 30rpx;

				.data-item {
					text-align: center;

					.num {
						font-weight: 600;
						font-size: 34rpx;
					}

					.sub-title {
						font-size: 24rpx;
						color: gray;
						margin-top: 8rpx;
					}
				}
			}
		}
	}

	.popover {
		padding: 20rpx;
		border-radius: 20rpx 20rpx 0 0;

		.title {
			margin-bottom: 20rpx;
			font-size: 40rpx;
			text-align: center;
		}

		.flex {
			display: flex;
			align-items: center;
			justify-content: flex-start;
			border-bottom: 1px solid #f5f5f5;
			line-height: 100rpx;
			font-size: 30rpx;
		}

		.avatar-wrapper {
			width: 70rpx;
			height: 70rpx;
			border: none;
			border-radius: 10rpx;
			margin-left: 20rpx;
			padding: 0;
		}
	}

	.list-box {
		height: 200rpx;
		margin: -10rpx auto 0;
		padding: 20rpx;
		box-sizing: border-box;
		border-radius: 12rpx;
	}
</style>