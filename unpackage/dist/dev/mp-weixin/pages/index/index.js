"use strict";
const common_vendor = require("../../common/vendor.js");
const api_api = require("../../api/api.js");
if (!Array) {
  const _easycom_up_search2 = common_vendor.resolveComponent("up-search");
  const _easycom_up_swiper2 = common_vendor.resolveComponent("up-swiper");
  const _easycom_up_notice_bar2 = common_vendor.resolveComponent("up-notice-bar");
  const _easycom_up_waterfall2 = common_vendor.resolveComponent("up-waterfall");
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  (_easycom_up_search2 + _easycom_up_swiper2 + _easycom_up_notice_bar2 + _easycom_up_waterfall2 + _easycom_up_icon2)();
}
const _easycom_up_search = () => "../../node-modules/uview-plus/components/u-search/u-search.js";
const _easycom_up_swiper = () => "../../node-modules/uview-plus/components/u-swiper/u-swiper.js";
const _easycom_up_notice_bar = () => "../../node-modules/uview-plus/components/u-notice-bar/u-notice-bar.js";
const _easycom_up_waterfall = () => "../../node-modules/uview-plus/components/u-waterfall/u-waterfall.js";
const _easycom_up_icon = () => "../../node-modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  (_easycom_up_search + _easycom_up_swiper + _easycom_up_notice_bar + WaterItem + _easycom_up_waterfall + _easycom_up_icon)();
}
const WaterItem = () => "./WaterItem.js";
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const keyword = common_vendor.ref("");
    const swiperList = common_vendor.ref([]);
    const flowList = common_vendor.ref([]);
    const showTopBtn = common_vendor.ref(false);
    common_vendor.onLoad(() => {
      api_api.getBanner().then((res) => {
        swiperList.value = res.bannerList;
      });
      api_api.getHomeList().then((res) => {
        flowList.value = res;
      });
    });
    common_vendor.onReachBottom(() => {
      setTimeout(() => {
        addRandomData();
      }, 1e3);
    });
    const goToDetail = (item) => {
      const can = JSON.stringify(item);
      common_vendor.index.navigateTo({
        url: `/pages/detail/detail?item=${encodeURIComponent(can)}`
      });
    };
    const addRandomData = () => {
      for (let i = 0; i < 10; i++) {
        let index = common_vendor.index.$u.random(0, flowList.value.length - 1);
        let item = JSON.parse(JSON.stringify(flowList.value[index]));
        item.id = common_vendor.index.$u.guid();
        flowList.value.push(item);
      }
    };
    common_vendor.onPageScroll((e) => {
      showTopBtn.value = e.scrollTop > 600;
    });
    const handleTop = () => {
      common_vendor.index.pageScrollTo({
        scrollTop: 0,
        duration: 300
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(($event) => keyword.value = $event),
        b: common_vendor.p({
          placeholder: "请输入",
          ["bg-color"]: "#e3e3e3",
          modelValue: keyword.value
        }),
        c: common_vendor.p({
          list: swiperList.value,
          ["key-name"]: "image",
          showTitle: true,
          indicator: true,
          indicatorMode: "line",
          circular: true,
          autoplay: true,
          radius: "8",
          height: "160"
        }),
        d: common_vendor.p({
          text: "这就累了？试试这个。我嘞个豆这是什么真好喝"
        }),
        e: common_vendor.w(({
          leftList
        }, s0, i0) => {
          return {
            a: common_vendor.f(leftList, (item, index, i1) => {
              return {
                a: "1cf27b2a-4-" + i0 + "-" + i1 + ",1cf27b2a-3",
                b: common_vendor.p({
                  item,
                  index
                }),
                c: index,
                d: common_vendor.o(($event) => goToDetail(item), index)
              };
            }),
            b: i0,
            c: s0
          };
        }, {
          name: "left",
          path: "e",
          vueId: "1cf27b2a-3"
        }),
        f: common_vendor.w(({
          rightList
        }, s0, i0) => {
          return {
            a: common_vendor.f(rightList, (item, index, i1) => {
              return {
                a: "1cf27b2a-5-" + i0 + "-" + i1 + ",1cf27b2a-3",
                b: common_vendor.p({
                  item,
                  index
                }),
                c: index,
                d: common_vendor.o(($event) => goToDetail(item), index)
              };
            }),
            b: i0,
            c: s0
          };
        }, {
          name: "right",
          path: "f",
          vueId: "1cf27b2a-3"
        }),
        g: common_vendor.o(($event) => flowList.value = $event),
        h: common_vendor.p({
          columns: "2",
          modelValue: flowList.value
        }),
        i: showTopBtn.value
      }, showTopBtn.value ? {
        j: common_vendor.p({
          name: "arrow-upward",
          color: "#fff",
          size: "36"
        }),
        k: common_vendor.o(handleTop)
      } : {});
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
