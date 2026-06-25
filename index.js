// pages/index/index.js
Page({
  startTest: function () {
    wx.navigateTo({
      url: '/pages/test/test'
    });
  },

  onShareAppMessage: function () {
    return {
      title: '测测你的守护非遗是哪种？',
      path: '/pages/index/index'
    };
  }
});