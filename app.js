// app.js
App({
  onLaunch: function () {
    // 初始化云开发（替换 env 为你的环境ID）
    wx.cloud.init({
      env: 'cloud1-d9gw2hxka9114fc05',   // 请替换为真实环境ID
      traceUser: true
    });
  }
});
