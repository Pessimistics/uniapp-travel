"use strict";
const common_vendor = require("../../common/vendor.js");
const api_api = require("../../api/api.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_image2 = common_vendor.resolveComponent("up-image");
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  const _easycom_up_popup2 = common_vendor.resolveComponent("up-popup");
  (_easycom_up_icon2 + _easycom_up_image2 + _easycom_uni_list_item2 + _easycom_uni_list2 + _easycom_up_popup2)();
}
const _easycom_up_icon = () => "../../node-modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_image = () => "../../node-modules/uview-plus/components/u-image/u-image.js";
const _easycom_uni_list_item = () => "../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../uni_modules/uni-list/components/uni-list/uni-list.js";
const _easycom_up_popup = () => "../../node-modules/uview-plus/components/u-popup/u-popup.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_image + _easycom_uni_list_item + _easycom_uni_list + _easycom_up_popup)();
}
const _sfc_main = {
  __name: "my",
  setup(__props) {
    common_vendor.onLoad(async () => {
      if (!common_vendor.index.getStorageSync("token")) {
        return;
      }
      let _userInfo = null;
      if (!common_vendor.index.getStorageSync("userInfo")) {
        _userInfo = await api_api.getUserInfo();
      } else {
        _userInfo = JSON.parse(common_vendor.index.getStorageSync("userInfo"));
      }
      const {
        avatarUrl,
        nickName
      } = _userInfo;
      userInfo.avatarUrl = avatarUrl;
      userInfo.nickName = nickName;
    });
    const userInfo = common_vendor.reactive({
      nickName: "",
      avatarUrl: ""
    });
    const show = common_vendor.ref(false);
    const extraIcon = common_vendor.reactive({
      color: "#666666",
      size: 22
    });
    const handleChooseAvatar = (e) => {
      userInfo.avatarUrl = e.detail.avatarUrl;
    };
    const changeName = (e) => {
      userInfo.nickName = e.detail.value;
    };
    const handleLogin = () => {
      common_vendor.index.showModal({
        title: "温馨提示",
        content: "授权微信登录后才能使用小程序",
        success() {
          common_vendor.index.login({
            success: async (res) => {
              const {
                token
              } = await api_api.login(res.code);
              common_vendor.index.setStorageSync("token", token);
              const {
                avatarUrl,
                nickName
              } = await api_api.getUserInfo();
              userInfo.avatarUrl = avatarUrl;
              userInfo.nickName = nickName;
              show.value = true;
            }
          });
        }
      });
    };
    const handleClose = () => {
      show.value = false;
    };
    const submit = () => {
      show.value = false;
      common_vendor.index.setStorageSync("userInfo", JSON.stringify(userInfo));
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          size: "28",
          color: "#fff",
          name: "calendar"
        }),
        b: common_vendor.p({
          size: "28",
          color: "#fff",
          name: "setting"
        }),
        c: common_vendor.p({
          size: "28",
          color: "#fff",
          name: "chat"
        }),
        d: !userInfo.nickName
      }, !userInfo.nickName ? {
        e: common_vendor.p({
          width: "60",
          height: "60",
          shape: "circle",
          src: "https://cdn.uviewui.com/uview/album/1.jpg"
        })
      } : {
        f: common_vendor.p({
          width: "60",
          height: "60",
          shape: "circle",
          src: userInfo.avatarUrl
        }),
        g: common_vendor.t(userInfo.nickName)
      }, {
        h: common_vendor.o(handleLogin),
        i: common_vendor.p({
          clickable: true,
          showArrow: true,
          title: "个人信息",
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            ...extraIcon,
            type: "auth"
          }
        }),
        j: common_vendor.p({
          clickable: true,
          showArrow: true,
          title: "我的购物车",
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            ...extraIcon,
            type: "cart"
          }
        }),
        k: common_vendor.p({
          clickable: true,
          showArrow: true,
          title: "用户反馈",
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            ...extraIcon,
            type: "chatboxes"
          }
        }),
        l: common_vendor.p({
          clickable: true,
          showArrow: true,
          title: "我的邮箱",
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            ...extraIcon,
            type: "email"
          }
        }),
        m: common_vendor.p({
          clickable: true,
          showArrow: true,
          title: "分享有礼",
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            ...extraIcon,
            type: "gift"
          }
        }),
        n: userInfo.avatarUrl,
        o: common_vendor.o(handleChooseAvatar),
        p: common_vendor.o(changeName),
        q: common_vendor.o(submit),
        r: common_vendor.o(handleClose),
        s: common_vendor.p({
          show: show.value,
          safeAreaInsetBottom: false
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-2f1ef635"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/my.js.map
