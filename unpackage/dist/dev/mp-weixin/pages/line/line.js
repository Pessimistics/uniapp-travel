"use strict";
const common_vendor = require("../../common/vendor.js");
const api_api = require("../../api/api.js");
if (!Array) {
  const _easycom_up_rate2 = common_vendor.resolveComponent("up-rate");
  const _easycom_up_scroll_list2 = common_vendor.resolveComponent("up-scroll-list");
  (_easycom_up_rate2 + _easycom_up_scroll_list2)();
}
const _easycom_up_rate = () => "../../node-modules/uview-plus/components/u-rate/u-rate.js";
const _easycom_up_scroll_list = () => "../../node-modules/uview-plus/components/u-scroll-list/u-scroll-list.js";
if (!Math) {
  (_easycom_up_rate + _easycom_up_scroll_list)();
}
const _sfc_main = {
  __name: "line",
  setup(__props) {
    const details = common_vendor.ref({});
    common_vendor.onLoad((opt) => {
      api_api.projectInfo({
        id: opt.id
      }).then((res) => {
        details.value = res;
      });
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: details.value.location
      }, details.value.location ? {
        b: details.value.markers,
        c: details.value.location[0],
        d: details.value.location[1]
      } : {}, {
        e: common_vendor.t(details.value.title),
        f: common_vendor.o(($event) => details.value.count = $event),
        g: common_vendor.p({
          count: 5,
          modelValue: details.value.count
        }),
        h: common_vendor.f(details.value.other, (item, k0, i0) => {
          return {
            a: item.url,
            b: common_vendor.t(item.name),
            c: item.id
          };
        }),
        i: common_vendor.p({
          indicator: true,
          indicatorColor: "#fff0f0",
          indicatorActiveColor: "#f56c6c"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f29b02c7"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/line/line.js.map
