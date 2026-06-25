好的，我根据你项目的所有信息，为你生成一份适配GitHub的专业README.md文件：

---

# 🏮 绘心遗韵贺卡生成器

> 一款基于微信小程序的非遗文化互动传播工具 · 性格测试 × 非遗匹配 × 个性贺卡

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/yourusername/your-repo.svg)](https://github.com/yourusername/your-repo/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/your-repo.svg)](https://github.com/yourusername/your-repo/network)
[![WeChat Mini Program](https://img.shields.io/badge/WeChat-小程序-07C160.svg)](https://developers.weixin.qq.com/miniprogram/dev/framework/)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-989898.svg)

---

## 📖 项目简介

**绘心遗韵贺卡生成器**是一款基于微信小程序的非遗文化互动传播工具。用户通过完成7道性格倾向测试题，系统自动匹配专属的非遗文化项目，并生成带有非遗元素（古诗词、传统纹样）的个性化电子贺卡。

项目以 **“文化传播 × 个性表达 × 轻量互动”** 为核心理念，通过“测试 → 匹配 → 生成 → 分享”的闭环流程，让用户在轻松有趣的互动中了解中国非物质文化遗产，实现文化传播的“润物细无声”。

### ✨ 核心亮点

- 🔮 **性格测试**：7道趣味测试题，匹配你的专属“守护非遗”
- 🎨 **非遗文化**：内置剪纸、皮影戏、云锦等7项国家级非遗
- 💌 **个性贺卡**：Canvas 2D绘制，支持自定义祝福语
- 🔒 **隐私优先**：纯本地工具，零数据上传
- 📱 **即开即用**：微信小程序，无需下载安装

---

## 🚀 功能预览

| 功能模块 | 核心功能 | 状态 |
|----------|----------|------|
| 首页引导 | 品牌展示、开始测试、分享配置 | ✅ 已完成 |
| 性格测试 | 题目展示、选项交互、进度缓存、得分计算、结果匹配 | ✅ 已完成 |
| 贺卡生成 | 非遗信息加载、Canvas绘制、祝福语输入、图片导出 | ✅ 已完成 |
| 内容安全 | 祝福语敏感词检测（云函数） | ✅ 已完成 |
| 相册保存 | 权限申请、图片保存至相册 | ✅ 已完成 |

---

## 🎯 匹配非遗一览

| ID | 非遗项目 | 古诗词 | 配套图标 |
|----|----------|--------|----------|
| 0 | 剪纸 | 镂彩裁云落素笺，红纹巧剪岁时妍 | ✂️ |
| 1 | 皮影戏 | 兽皮镂影映灯纱，漫演悲欢几度赊 | 🎭 |
| 2 | 云锦 | 经纬千丝织落霞，金陵锦缎染芳华 | 🧵 |
| 3 | 龙泉青瓷 | 琢土凝烟淬碧华，青如秋水润无瑕 | 🏺 |
| 4 | 二十四节气 | 观日循星序岁华，农耕四季倚星槎 | 🌾 |
| 5 | 制茶 | 轻撷春芽入竹筐，揉蒸慢炒溢清香 | 🍵 |
| 6 | 呼麦 | 长喉双韵啸风沙，万里云天是故家 | 🎵 |

---

## 🛠 技术栈

| 领域 | 技术 | 说明 |
|------|------|------|
| 开发框架 | 微信小程序原生开发 | 官方框架，基础库3.0.0+ |
| 视图层 | WXML + WXSS | 小程序原生标记语言 |
| 绘图引擎 | Canvas 2D API | 原生绘图接口，无需第三方库 |
| 数据存储 | wx.setStorageSync / getStorageSync | 本地存储，零数据上传 |
| 云服务 | 微信云开发 | 内容安全检测（msgSecCheck） |
| 版本控制 | Git + GitHub | 代码版本管理 |
| 开发工具 | 微信开发者工具 Stable | 官方IDE |

---

## 📁 项目结构

```
.
├── pages/                         # 主包页面
│   ├── index/                     # 首页引导模块
│   │   ├── index.wxml
│   │   ├── index.wxss
│   │   ├── index.js
│   │   └── index.json
│   └── test/                      # 性格测试模块
│       ├── test.wxml
│       ├── test.wxss
│       ├── test.js
│       └── test.json
│
├── packageCard/                   # 分包：贺卡生成模块
│   ├── config/
│   │   └── heritageData.js        # 非遗信息配置
│   ├── images/
│   │   └── heritage/              # 7张非遗背景图
│   └── pages/
│       └── card/                  # 贺卡生成页
│           ├── card.wxml
│           ├── card.wxss
│           ├── card.js
│           └── card.json
│
├── config/                        # 主包配置
│   ├── global.js                  # 全局常量
│   └── testQuestions.js           # 测试题目配置
│
├── images/                        # 主包图片
│   └── share.png                  # 分享卡片图
│
├── utils/                         # 工具函数
│   └── system.js                  # 系统交互工具
│
├── cloudfunctions/                # 云函数
│   └── msgSecCheck/               # 内容安全检测
│       ├── index.js
│       ├── package.json
│       └── config.json
│
├── app.js                         # 小程序入口
├── app.json                       # 全局配置
├── app.wxss                       # 全局样式
├── project.config.json            # 项目配置
└── sitemap.json                   # 站点地图配置
```

---

## 🚀 快速开始

### 前置条件

- 微信开发者工具（Stable版本）
- 微信小程序AppID（wxbd3c095e8934bb14）
- 微信云开发环境（用于内容安全检测）

### 安装步骤

1. **克隆仓库**

```bash
git clone https://github.com/yourusername/huixinyiyun.git
cd huixinyiyun
```

2. **打开项目**

使用微信开发者工具导入项目，填入你的AppID。

3. **配置云开发**

在 `app.js` 中替换你的云环境ID：

```javascript
wx.cloud.init({
  env: '你的环境ID',  // 替换为实际环境ID
  traceUser: true
});
```

4. **部署云函数**

右键 `cloudfunctions/msgSecCheck` → 选择「上传并部署：云端安装依赖」

5. **添加图片资源**

将7张非遗背景图放入 `packageCard/images/heritage/` 目录：

```
packageCard/images/heritage/
├── JIANZUI.png      # 剪纸
├── PIYINGXI.png     # 皮影戏
├── YUNJING.png      # 云锦
├── YUNYAO.png       # 龙泉青瓷
├── ERSHISIJIEQI.png # 二十四节气
├── CHAYE.png        # 制茶
└── HUMAI.png        # 呼麦
```

6. **编译运行**

点击微信开发者工具的「编译」按钮，即可在模拟器中预览。

---

## 📱 使用流程

```
打开小程序 → 点击「开始测试」
    ↓
完成7道性格测试题
    ↓
系统自动匹配非遗项目（剪纸/皮影戏/云锦/...）
    ↓
进入贺卡生成页 → 输入祝福语
    ↓
点击「保存贺卡到相册」
    ↓
授权相册权限 → 保存成功 ✅
```

---

## 📖 软件工程文档

本项目严格按照GB/T 8567-2006《计算机软件文档编制规范》编制完整文档：

| 序号 | 文档名称 | 说明 |
|------|----------|------|
| 1 | [可行性分析报告](./docs/可行性分析报告.md) | 技术、经济、法律、操作四维度评估 |
| 2 | [需求规格说明书](./docs/需求规格说明书.md) | 14项功能需求 + 非功能需求 |
| 3 | [概要设计说明书](./docs/概要设计说明书.md) | 分层架构 + 6大模块划分 |
| 4 | [详细设计说明书](./docs/详细设计说明书.md) | 核心函数 + 算法流程图 |
| 5 | [测试计划与报告](./docs/测试计划与报告.md) | 38个测试用例，100%通过率 |

---

## 🧪 测试结果

| 测试类型 | 用例数 | 通过数 | 通过率 |
|----------|--------|--------|--------|
| 首页引导模块 | 3 | 3 | 100% |
| 性格测试模块 | 9 | 9 | 100% |
| 贺卡生成模块 | 16 | 16 | 100% |
| 数据配置模块 | 2 | 2 | 100% |
| 非功能测试 | 8 | 8 | 100% |
| **合计** | **38** | **38** | **100%** |

- ✅ 无P0/P1/P2级别缺陷
- ✅ 启动时间 ≤ 1.2s
- ✅ Canvas绘制 ≤ 150ms
- ✅ 主包大小 1.3MB

---

## 🤖 AI辅助声明

本项目在开发过程中使用了AI辅助工具（deepseek），所有AI生成内容均经过人工审核和修改。详细使用记录请参考[期末大作业说明书](./docs/期末大作业说明书.md)中的“AI工具使用汇总声明”章节。

---

## 👤 作者

| 项目 | 信息 |
|------|------|
| **姓名** | 王娜 |
| **学号** | 2408090601013 |
| **班级** | 数媒2401 |
| **学校** | 湖南工业大学包装工程学院 |
| **课程** | 《软件工程》2025-2026-2学期 |
| **指导教师** | 钟云飞 |

---

## 🙏 致谢

- 感谢钟云飞老师的悉心指导
- 感谢《软件工程》课程提供的实践平台
- 感谢微信小程序官方提供的开发工具和文档
- 感谢文心一言AI提供的辅助支持

---

## 📞 联系方式

如有问题或建议，欢迎通过以下方式联系：

- GitHub Issues: [提交Issue](https://github.com/7naby/Persona-Intangible-Cultural-Heritage-Greeting-Card)
- 邮箱: [1525120047@qq.com](mailto:1525120047l@qq.com)

---

## ⭐ 支持项目

如果这个项目对你有帮助，欢迎：

- ⭐ Star 这个仓库
- 🔄 Fork 这个仓库
- 📢 分享给更多对非遗文化感兴趣的朋友

---

*“绘心遗韵”——用科技绘就心灵的文化印记，让非遗在指尖传承。*
