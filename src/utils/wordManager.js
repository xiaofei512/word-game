import wordsData from './words.json';
import storage from './storage.js';

class WordManager {
  constructor() {
    this.words = wordsData;
  }

  // 获取所有单词
  getAllWords() {
    return this.words;
  }

  // 根据ID获取单词
  getWordById(id) {
    return this.words.find(word => word.id === id);
  }

  // 根据ID数组获取单词列表
  getWordsByIds(ids) {
    return ids.map(id => this.getWordById(id)).filter(Boolean);
  }

  // 生成今日学习单词（如果还没有的话）
  generateTodayWords(count = 10) {
    let todayWords = storage.getTodayWords();
    
    // 如果是新的一天或者没有今日单词，重新生成
    if (storage.isNewDay() || todayWords.length === 0) {
      const learnedWords = this.getLearnedWordIds();
      const availableWords = this.words
        .filter(word => !learnedWords.includes(word.id))
        .slice(0, count);
      
      todayWords = availableWords.map(word => word.id);
      storage.saveTodayWords(todayWords);
    }
    
    return this.getWordsByIds(todayWords);
  }

  // 获取已学习的单词ID
  getLearnedWordIds() {
    const wordStatus = storage.getWordStatus();
    return Object.keys(wordStatus)
      .filter(id => wordStatus[id].learned)
      .map(id => parseInt(id));
  }

  // 标记单词为已学习
  markWordAsLearned(wordId) {
    storage.updateWordStatus(wordId, {
      learned: true,
      learnedDate: new Date().toISOString().split('T')[0]
    });

    // 更新用户进度
    const progress = storage.getUserProgress();
    progress.totalLearned += 1;
    progress.todayLearned = (progress.todayLearned || 0) + 1;
    progress.points += 10; // 每学会一个单词获得10分
    storage.saveUserProgress(progress);

    // 检查成就
    this.checkAchievements();
  }

  // 记录单词错误
  markWordAsWrong(wordId) {
    storage.addWrongWord(wordId);
    storage.updateWordStatus(wordId, {
      wrongCount: (storage.getWordStatus()[wordId]?.wrongCount || 0) + 1
    });
  }

  // 获取错题单词
  getWrongWords() {
    const wrongIds = storage.getWrongWords();
    return this.getWordsByIds(wrongIds);
  }

  // 获取需要复习的单词
  getReviewWords() {
    const wordStatus = storage.getWordStatus();
    const today = new Date();
    const reviewWords = [];

    Object.keys(wordStatus).forEach(id => {
      const status = wordStatus[id];
      if (status.learned && status.learnedDate) {
        const learnedDate = new Date(status.learnedDate);
        const daysSinceLearned = Math.floor((today - learnedDate) / (1000 * 60 * 60 * 24));
        
        // 艾宾浩斯遗忘曲线：1天、3天、7天、15天、30天后需要复习
        const reviewSchedule = [1, 3, 7, 15, 30];
        const reviewCount = status.reviewCount || 0;
        
        if (reviewCount < reviewSchedule.length && 
            daysSinceLearned >= reviewSchedule[reviewCount]) {
          reviewWords.push(parseInt(id));
        }
      }
    });

    return this.getWordsByIds(reviewWords);
  }

  // 标记单词已复习
  markWordAsReviewed(wordId) {
    const status = storage.getWordStatus()[wordId] || {};
    storage.updateWordStatus(wordId, {
      reviewCount: (status.reviewCount || 0) + 1,
      lastReviewed: new Date().toISOString().split('T')[0]
    });

    // 获得复习积分
    const progress = storage.getUserProgress();
    progress.points += 5; // 复习获得5分
    storage.saveUserProgress(progress);
  }

  // 生成测试题目
  generateQuizQuestions(count = 10) {
    const learnedIds = this.getLearnedWordIds();
    const learnedWords = this.getWordsByIds(learnedIds);
    
    if (learnedWords.length < 4) {
      return []; // 至少需要4个已学单词才能生成选择题
    }

    const questions = [];
    const usedWords = new Set();

    for (let i = 0; i < Math.min(count, learnedWords.length); i++) {
      let targetWord;
      do {
        targetWord = learnedWords[Math.floor(Math.random() * learnedWords.length)];
      } while (usedWords.has(targetWord.id));
      
      usedWords.add(targetWord.id);

      // 生成干扰选项
      const wrongOptions = learnedWords
        .filter(word => word.id !== targetWord.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(word => word.meaning);

      const options = [targetWord.meaning, ...wrongOptions]
        .sort(() => Math.random() - 0.5);

      questions.push({
        id: targetWord.id,
        word: targetWord.word,
        phonetic: targetWord.phonetic,
        correctAnswer: targetWord.meaning,
        options: options,
        example: targetWord.example,
        translation: targetWord.translation
      });
    }

    return questions;
  }

  // 检查成就
  checkAchievements() {
    const progress = storage.getUserProgress();
    const achievements = [];

    // 学习数量成就
    if (progress.totalLearned >= 10 && storage.addAchievement('newbie')) {
      achievements.push('词汇萌新');
    }
    if (progress.totalLearned >= 50 && storage.addAchievement('apprentice')) {
      achievements.push('单词学徒');
    }
    if (progress.totalLearned >= 100 && storage.addAchievement('knight')) {
      achievements.push('单词骑士');
    }
    if (progress.totalLearned >= 200 && storage.addAchievement('master')) {
      achievements.push('词汇大师');
    }

    // 连续学习天数成就
    if (progress.streakDays >= 7 && storage.addAchievement('week_streak')) {
      achievements.push('坚持一周');
    }
    if (progress.streakDays >= 30 && storage.addAchievement('month_streak')) {
      achievements.push('坚持一月');
    }

    return achievements; // 返回新获得的成就
  }

  // 获取学习进度统计
  getProgressStats() {
    const progress = storage.getUserProgress();
    const todayWords = storage.getTodayWords();
    const learnedToday = this.getTodayLearnedCount();
    
    return {
      totalWords: this.words.length,
      totalLearned: progress.totalLearned,
      todayTarget: todayWords.length,
      todayLearned: learnedToday,
      points: progress.points,
      streakDays: progress.streakDays,
      wrongWordsCount: storage.getWrongWords().length,
      achievementsCount: storage.getAchievements().length
    };
  }

  // 获取今天已学习的单词数量
  getTodayLearnedCount() {
    const today = new Date().toISOString().split('T')[0];
    const wordStatus = storage.getWordStatus();
    
    return Object.values(wordStatus).filter(status => 
      status.learned && status.learnedDate === today
    ).length;
  }
}

// 创建单例实例
const wordManager = new WordManager();

export default wordManager;