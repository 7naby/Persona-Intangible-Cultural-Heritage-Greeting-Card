// pages/test/test.js
import { testQuestions } from '../../config/testQuestions';
import { GLOBAL_CONFIG } from '../../config/global';

Page({
  data: {
    questions: [],          // 所有题目
    currentIndex: 0,        // 当前第几题（从0开始）
    selectedIndex: -1,      // 当前选中了第几个选项（-1表示未选）
    scores: [0, 0, 0, 0, 0, 0, 0], // 7个非遗项目的得分数组
    totalQuestions: 0,      // 总题数
    progressWidth: ''       // ★ 修复点：进度条宽度百分比（由 JS 计算好传给 WXML）
  },

  onLoad() {
    this.loadQuestions();
    this.loadProgress();
  },

  // 1. 加载题目配置
  loadQuestions() {
    // 深拷贝题目数据，避免修改原始配置
    const questions = JSON.parse(JSON.stringify(testQuestions));
    
    // 为每道题的每个选项添加 marker 字段（A/B/C/D）
    questions.forEach((question, qIndex) => {
      question.options.forEach((option, oIndex) => {
        // 用 charCodeAt 计算：A(65) + 索引
        option.marker = String.fromCharCode(65 + oIndex);
      });
    });
    
    this.setData({
      questions: questions,
      totalQuestions: questions.length
    });
    this.updateProgress();
  },

  // 2. 加载本地缓存的答题进度（断点续答功能）
  loadProgress() {
    try {
      const progress = wx.getStorageSync('test_progress');
      // 判断缓存是否存在，且是否在有效期内（7天）
      if (progress && (Date.now() - progress.timestamp) < GLOBAL_CONFIG.PROGRESS_EXPIRE_TIME) {
        this.setData({
          currentIndex: progress.current_step,
          scores: progress.scores
        });
        // 恢复进度后更新进度条
        this.updateProgress();
      } else {
        // 过期则清除
        wx.removeStorageSync('test_progress');
      }
    } catch (e) {
      console.log('读取进度失败', e);
    }
  },

  // 3. ★ 核心修复函数：专门用来更新进度条宽度，避免 WXML 里写复杂算式导致报错
  updateProgress() {
    const total = this.data.totalQuestions;
    if (total === 0) return;
    // 计算百分比
    const percent = ((this.data.currentIndex + 1) / total) * 100;
    // 拼出完整的 style 字符串，比如 "width: 33.33%;"
    const styleStr = `width: ${percent.toFixed(2)}%;`;
    this.setData({
      progressStyle: styleStr
    });
  },

  // 4. 点击选项
  handleOptionSelect(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ selectedIndex: index });
  },

  // 5. 点击下一题 / 查看结果
  handleNext() {
    const { currentIndex, questions, selectedIndex, scores } = this.data;
    
    // 防呆处理：未选则不能继续
    if (selectedIndex === -1) return;

    // 累加得分：当前选中选项的 scores 数组 加到 总 scores 上
    const currentQuestion = questions[currentIndex];
    const selectedOption = currentQuestion.options[selectedIndex];
    const newScores = scores.map((score, idx) => score + selectedOption.scores[idx]);
    
    // 更新分数
    this.setData({ scores: newScores });
    
    // 保存当前进度到本地
    this.saveProgress();

    // 判断是否是最后一题
    if (currentIndex < questions.length - 1) {
      // 进入下一题
      this.setData({
        currentIndex: currentIndex + 1,
        selectedIndex: -1   // 重置选中状态
      });
      // ★ 切换题目后更新进度条
      this.updateProgress();
      // 页面滚动到顶部（提升体验）
      wx.pageScrollTo({ scrollTop: 0, duration: 300 });
    } else {
      // 计算最终结果并跳转
      this.calculateResult();
    }
  },

  // 6. 缓存答题进度到本地存储
  saveProgress() {
    try {
      wx.setStorageSync('test_progress', {
        current_step: this.data.currentIndex,
        scores: this.data.scores,
        timestamp: Date.now()
      });
    } catch (e) {
      console.log('保存进度失败', e);
    }
  },

  // 7. 计算匹配的非遗项目（得分最高的那个）
  calculateResult() {
    const { scores } = this.data;
    // 找出最大分数
    const maxScore = Math.max(...scores);
    // 找出第一个最大分数的索引（即匹配的非遗 ID）
    const heritageIndex = scores.indexOf(maxScore);
    
    // 清除答题缓存（防止下次进入残留）
    try {
      wx.removeStorageSync('test_progress');
    } catch (e) {}

    // 跳转到贺卡生成页，并把匹配的 ID 传过去
    wx.redirectTo({
      url: `/packageCard/pages/card/card?heritageId=${heritageIndex}`
    });
  }
});