import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Award, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import WordCard from '../components/WordCard';
import AnimeSoundEffect, { soundEffects } from '../components/AnimeSoundEffect';
import wordManager from '../utils/wordManager';

const Learn = () => {
  const navigate = useNavigate();
  const [todayWords, setTodayWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [learnedCount, setLearnedCount] = useState(0);
  const [showCompleted, setShowCompleted] = useState(false);
  const [newAchievements, setNewAchievements] = useState([]);
  const [showAchievement, setShowAchievement] = useState(false);
  const [soundEffect, setSoundEffect] = useState({ show: false, text: '', type: 'positive' });

  useEffect(() => {
    // 获取今日学习单词
    const words = wordManager.generateTodayWords(10);
    setTodayWords(words);
    
    // 获取已学习数量
    const learned = wordManager.getTodayLearnedCount();
    setLearnedCount(learned);
  }, []);

  const handleKnowWord = (wordId) => {
    wordManager.markWordAsLearned(wordId);
    setLearnedCount(prev => prev + 1);
    
    // 显示正确音效
    setSoundEffect({ ...soundEffects.correct, show: true });
    
    // 检查成就
    const achievements = wordManager.checkAchievements();
    if (achievements.length > 0) {
      setNewAchievements(achievements);
      setShowAchievement(true);
      // 成就解锁音效
      setTimeout(() => {
        setSoundEffect({ ...soundEffects.levelUp, show: true });
      }, 1000);
    }
  };

  const handleDontKnowWord = (wordId) => {
    wordManager.markWordAsWrong(wordId);
    // 显示鼓励音效
    setSoundEffect({ ...soundEffects.tryAgain, show: true });
  };

  const handleNextWord = () => {
    if (currentIndex < todayWords.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setShowCompleted(false);
  };

  if (todayWords.length === 0) {
    return (
      <div className="pb-6 pt-6 px-4">
        <div className="flex items-center mb-5">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-anime-yellow transition-colors mr-3"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-comic font-bold text-white">单词学习</h1>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg text-center">
          <BookOpen size={36} className="mx-auto mb-3 text-gray-400" />
          <p className="text-gray-600 text-sm">今天的单词都学完了！</p>
          <p className="text-gray-500 text-xs mt-2">明天再来学习新单词吧～</p>
        </div>
      </div>
    );
  }

  if (showCompleted) {
    return (
      <div className="pb-6 pt-6 px-4">
        <div className="text-center mb-5">
          <h1 className="text-2xl font-comic font-bold text-white mb-2">
            🎉 学习完成！
          </h1>
          <p className="text-white/80 text-sm">今天学习了 {learnedCount} 个新单词</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg text-center mb-4">
          <Award size={48} className="mx-auto mb-3 text-anime-yellow" />
          <h2 className="text-lg font-comic font-bold text-gray-800 mb-2">
            太棒了！
          </h2>
          <p className="text-gray-600 mb-4 text-sm">
            坚持学习是成功的关键，继续加油！
          </p>
          
          <div className="flex space-x-3">
            <button
              onClick={handleRestart}
              className="flex-1 bg-anime-blue text-white py-2.5 px-4 rounded-xl font-bold hover:bg-blue-500 transition-colors text-sm"
            >
              再复习一遍
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 bg-anime-pink text-white py-2.5 px-4 rounded-xl font-bold hover:bg-pink-500 transition-colors text-sm"
            >
              回到首页
            </button>
          </div>
        </div>

        <button
          onClick={() => navigate('/test')}
          className="w-full bg-gradient-to-r from-anime-yellow to-anime-pink text-white py-3 px-5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-shadow text-sm"
        >
          <Target className="inline mr-2" size={16} />
          开始测试
        </button>
      </div>
    );
  }

  const currentWord = todayWords[currentIndex];
  const progress = Math.round(((currentIndex + 1) / todayWords.length) * 100);

  return (
    <>
      <div className="h-full flex flex-col px-4 py-4">
        {/* 头部 */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-anime-yellow transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-comic font-bold text-white">单词学习</h1>
          <div className="text-white text-xs">
            {currentIndex + 1}/{todayWords.length}
          </div>
        </div>

        {/* 进度条 */}
        <div className="mb-4">
          <div className="flex justify-between text-white/80 text-xs mb-1">
            <span>学习进度</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-1.5 mb-2">
            <motion.div
              className="bg-gradient-to-r from-anime-pink to-anime-yellow h-1.5 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          {/* 分隔线 */}
          <div className="w-full h-px bg-black/30"></div>
        </div>

        {/* 单词卡片区域 - 使用flex-1让它占据剩余空间并居中 */}
        <div className="flex-1 flex items-center justify-center min-h-0 pt-4">
          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <WordCard
                  word={currentWord}
                  onKnow={handleKnowWord}
                  onDontKnow={handleDontKnowWord}
                  onNext={handleNextWord}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 学习统计 - 固定在底部 */}
        <div className="bg-orange-500 rounded-lg p-3 shadow-lg">
          <div className="flex justify-center space-x-8 text-white">
            <div className="text-center">
              <div className="text-lg font-bold">{learnedCount}</div>
              <div className="text-sm font-medium">今日已学</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">{todayWords.length - currentIndex - 1}</div>
              <div className="text-sm font-medium">剩余单词</div>
            </div>
          </div>
        </div>
      </div>

      {/* 成就弹窗 */}
      <AnimatePresence>
        {showAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-5 max-w-xs w-full text-center shadow-xl mx-4"
            >
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="text-lg font-comic font-bold text-gray-800 mb-2">
                新成就解锁！
              </h3>
              <div className="space-y-2 mb-4">
                {newAchievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-anime-pink to-anime-yellow text-white py-1.5 px-3 rounded-full text-sm"
                  >
                    {achievement}
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowAchievement(false)}
                className="bg-anime-blue text-white py-2 px-4 rounded-xl font-bold hover:bg-blue-500 transition-colors text-sm"
              >
                太棒了！
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 音效组件 */}
      <AnimeSoundEffect
        text={soundEffect.text}
        show={soundEffect.show}
        type={soundEffect.type}
        onComplete={() => setSoundEffect({ show: false, text: '', type: 'positive' })}
      />
    </>
  );
};

export default Learn;