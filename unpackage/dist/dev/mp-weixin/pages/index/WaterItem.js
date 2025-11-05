"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_up_lazy_load2 = common_vendor.resolveComponent("up-lazy-load");
  _easycom_up_lazy_load2();
}
const _easycom_up_lazy_load = () => "../../node-modules/uview-plus/components/u-lazy-load/u-lazy-load.js";
if (!Math) {
  _easycom_up_lazy_load();
}
const _sfc_main = {
  __name: "WaterItem",
  props: {
    item: {
      type: Object,
      required: true,
      default: () => ({})
      // 提供默认值
    },
    index: {
      type: Number,
      required: true,
      default: 0
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          threshold: "-220",
          image: __props.item.img,
          ["border-radius"]: "10",
          index: __props.index
        }),
        b: common_vendor.t(__props.item.title),
        c: common_vendor.t(__props.item.times),
        d: __props.item.tag && __props.item.tag.length > 0
      }, __props.item.tag && __props.item.tag.length > 0 ? common_vendor.e({
        e: __props.item.tag[0]
      }, __props.item.tag[0] ? {
        f: common_vendor.t(__props.item.tag[0])
      } : {}, {
        g: __props.item.tag[1]
      }, __props.item.tag[1] ? {
        h: common_vendor.t(__props.item.tag[1])
      } : {}) : {}, {
        i: __props.item.dot
      }, __props.item.dot ? {
        j: common_vendor.t(__props.item.isDot)
      } : {});
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/WaterItem.js.map
