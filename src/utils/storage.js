// localStorage 工具类
class Storage {
  // 获取用户进度
  getUserProgress() {
    const defaultProgress = {
      streakDays: 0,
      totalLearned: 0,
      points: 0,
      todayLearned: 0
    };
    
    const stored = localStorage.getItem('userProgress');
    return stored ? { ...defaultProgress, ...JSON.parse(stored) } : defaultProgress;
  }

  // 保存用户进度
  saveUserProgress(progress) {
    localStorage.setItem('userProgress', JSON.stringify(progress));
  }

  // 获取今日单词
  getTodayWords() {
    const stored = localStorage.getItem('todayWords');
    return stored ? JSON.parse(stored) : [];
  }

  // 保存今日单词
  saveTodayWords(wordIds) {
    localStorage.setItem('todayWords', JSON.stringify(wordIds));
  }

  // 获取单词状态
  getWordStatus() {
    const stored = localStorage.getItem('wordStatus');
    return stored ? JSON.parse(stored) : {};
  }

  // 保存单词状态
  saveWordStatus(status) {
    localStorage.setItem('wordStatus', JSON.stringify(status));
  }

  // 更新单个单词状态
  updateWordStatus(wordId, status) {
    const allStatus = this.getWordStatus();
    allStatus[wordId] = {
      ...allStatus[wordId],
      ...status,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    this.saveWordStatus(allStatus);
  }

  // 获取错题本
  getWrongWords() {
    const stored = localStorage.getItem('wrongWords');
    return stored ? JSON.parse(stored) : [];
  }

  // 添加错题
  addWrongWord(wordId) {
    const wrongWords = this.getWrongWords();
    if (!wrongWords.includes(wordId)) {
      wrongWords.push(wordId);
      localStorage.setItem('wrongWords', JSON.stringify(wrongWords));
    }
  }

  // 移除错题
  removeWrongWord(wordId) {
    const wrongWords = this.getWrongWords();
    const filtered = wrongWords.filter(id => id !== wordId);
    localStorage.setItem('wrongWords', JSON.stringify(filtered));
  }

  // 获取成就
  getAchievements() {
    const stored = localStorage.getItem('achievements');
    return stored ? JSON.parse(stored) : [];
  }

  // 添加成就
  addAchievement(achievementId) {
    const achievements = this.getAchievements();
    if (!achievements.includes(achievementId)) {
      achievements.push(achievementId);
      localStorage.setItem('achievements', JSON.stringify(achievements));
      return true; // 新成就
    }
    return false; // 已有成就
  }

  // 获取学习统计
  getStudyStats() {
    const defaultStats = {
      totalStudyTime: 0, // 总学习时间(分钟)
      studyDates: [], // 学习日期数组
      weeklyProgress: [0, 0, 0, 0, 0, 0, 0], // 本周每日学习数量
      monthlyProgress: {} // 月度进度 {date: count}
    };
    
    const stored = localStorage.getItem('studyStats');
    return stored ? { ...defaultStats, ...JSON.parse(stored) } : defaultStats;
  }

  // 保存学习统计
  saveStudyStats(stats) {
    localStorage.setItem('studyStats', JSON.stringify(stats));
  }

  // 清除所有数据
  clearAllData() {
    const keys = ['userProgress', 'todayWords', 'wordStatus', 'wrongWords', 'achievements', 'studyStats'];
    keys.forEach(key => localStorage.removeItem(key));
  }

  // 检查是否是新的一天
  isNewDay() {
    const today = new Date().toISOString().split('T')[0];
    const lastDate = localStorage.getItem('lastActiveDate');
    
    if (lastDate !== today) {
      localStorage.setItem('lastActiveDate', today);
      return true;
    }
    return false;
  }
}

// 创建单例实例
const storage = new Storage();

export default storage;