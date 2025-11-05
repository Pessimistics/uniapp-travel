"use strict";
const common_vendor = require("../../common/vendor.js");
const api_api = require("../../api/api.js");
const _sfc_main = {
  __name: "like",
  setup(__props) {
    const likes = common_vendor.ref([]);
    common_vendor.onLoad(() => {
      api_api.likeList().then((res) => {
        likes.value = res;
        common_vendor.index.__f__("log", "at pages/like/like.vue:38", res);
      });
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(likes.value, (item, k0, i0) => {
          return {
            a: item.img,
            b: common_vendor.t(item.title),
            c: common_vendor.t(item.introduce),
            d: item.id
          };
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-03e14ebf"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/like/like.js.map
