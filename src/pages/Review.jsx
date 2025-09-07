import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Volume2, Check, X, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import wordManager from '../utils/wordManager';

const Review = () => {
  const navigate = useNavigate();
  const [wrongWords, setWrongWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reviewedWords, setReviewedWords] = useState([]);
  const [showCompletion, setShowCompletion] = useState(false);
  const [mode, setMode] = useState('list'); // 'list' 或 'review'

  useEffect(() => {
    const words = wordManager.getWrongWords();
    setWrongWords(words);
    
    if (words.length === 0) {
      setShowCompletion(true);
    }
  }, []);

  const playPronunciation = (word) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const handleMarkAsLearned = (wordId) => {
    // 从错题本移除
    wordManager.removeWrongWord(wordId);
    // 标记为已复习
    wordManager.markWordAsReviewed(wordId);
    
    setReviewedWords(prev => [...prev, wordId]);
    
    if (currentIndex < wrongWords.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowCompletion(true);
    }
  };

  const handleKeepInReview = () => {
    if (currentIndex < wrongWords.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowCompletion(true);
    }
  };

  const resetReview = () => {
    setCurrentIndex(0);
    setReviewedWords([]);
    setShowCompletion(false);
    setMode('list');
  };

  if (wrongWords.length === 0) {
    return (
      <div className="pb-6 pt-6 px-4">
        <div className="flex items-center mb-5">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-anime-yellow transition-colors mr-3"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-comic font-bold text-white">错题复习</h1>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg text-center">
          <BookOpen size={48} className="mx-auto mb-3 text-green-400" />
          <h2 className="text-lg font-comic font-bold text-gray-800 mb-2">
            🎉 太棒了！
          </h2>
          <p className="text-gray-600 mb-4 text-sm">
            你目前没有需要复习的错题！<br />
            继续学习新单词或者做测试来巩固知识吧～
          </p>
          
          <div className="flex space-x-3">
            <button
              onClick={() => navigate('/learn')}
              className="flex-1 bg-anime-blue text-white py-2.5 px-4 rounded-xl font-bold hover:bg-blue-500 transition-colors text-sm"
            >
              学习新单词
            </button>
            <button
              onClick={() => navigate('/test')}
              className="flex-1 bg-anime-pink text-white py-2.5 px-4 rounded-xl font-bold hover:bg-pink-500 transition-colors text-sm"
            >
              开始测试
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showCompletion) {
    return (
      <div className="pb-6 pt-6 px-4">
        <div className="text-center mb-5">
          <h1 className="text-2xl font-comic font-bold text-white mb-2">
            🎊 复习完成！
          </h1>
          <p className="text-white/80 text-sm">
            复习了 {reviewedWords.length} 个单词，继续加油！
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg text-center mb-4">
          <div className="text-4xl mb-3">📚</div>
          <h2 className="text-lg font-comic font-bold text-gray-800 mb-2">
            学习成果满满！
          </h2>
          <p className="text-gray-600 mb-4 text-sm">
            定期复习是掌握单词的关键，你做得很好！
          </p>
          
          <div className="flex space-x-3">
            <button
              onClick={resetReview}
              className="flex-1 bg-anime-blue text-white py-2.5 px-4 rounded-xl font-bold hover:bg-blue-500 transition-colors flex items-center justify-center text-sm"
            >
              <RotateCcw size={16} className="mr-1" />
              重新复习
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 bg-anime-pink text-white py-2.5 px-4 rounded-xl font-bold hover:bg-pink-500 transition-colors text-sm"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'list') {
    return (
      <div className="pb-6 pt-6 px-4">
        <div className="flex items-center mb-4">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-anime-yellow transition-colors mr-3"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-comic font-bold text-white flex-1">错题本</h1>
          <div className="text-white text-xs">
            {wrongWords.length} 个单词
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-comic font-bold text-gray-800">
              需要复习的单词
            </h2>
            <button
              onClick={() => setMode('review')}
              className="bg-gradient-to-r from-anime-pink to-anime-yellow text-white py-1.5 px-3 rounded-xl font-bold text-xs hover:shadow-lg transition-shadow"
            >
              开始复习
            </button>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto">
            {wrongWords.map((word, index) => (
              <motion.div
                key={word.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-xl p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-sm font-bold text-gray-800 font-comic">
                        {word.word}
                      </h3>
                      <button
                        onClick={() => playPronunciation(word.word)}
                        className="text-anime-pink hover:text-pink-600 transition-colors"
                      >
                        <Volume2 size={12} />
                      </button>
                    </div>
                    <p className="text-gray-600 text-xs mb-1">{word.phonetic}</p>
                    <p className="text-gray-800 text-xs font-medium mb-1">{word.meaning}</p>
                    <div className="bg-white/50 rounded-lg p-2">
                      <p className="text-xs text-gray-600 italic mb-1">{word.example}</p>
                      <p className="text-xs text-gray-500">{word.translation}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 复习模式
  const currentWord = wrongWords[currentIndex];
  const progress = Math.round(((currentIndex + 1) / wrongWords.length) * 100);

  return (
    <div className="pb-6 pt-6 px-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setMode('list')}
          className="text-white hover:text-anime-yellow transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-comic font-bold text-white">错题复习</h1>
        <div className="text-white text-xs">
          {currentIndex + 1} / {wrongWords.length}
        </div>
      </div>

      {/* 进度条 */}
      <div className="mb-4">
        <div className="flex justify-between text-white/80 text-xs mb-1">
          <span>复习进度</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-1.5">
          <motion.div
            className="bg-gradient-to-r from-red-400 to-pink-400 h-1.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg mb-4 border border-red-300"
        >
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <h2 className="text-2xl font-comic font-bold text-gray-800">
                {currentWord.word}
              </h2>
              <button
                onClick={() => playPronunciation(currentWord.word)}
                className="bg-anime-pink text-white p-2 rounded-full hover:bg-pink-500 transition-colors shadow-lg"
              >
                <Volume2 size={16} />
              </button>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{currentWord.phonetic}</p>
            
            <div className="bg-anime-yellow/20 rounded-xl p-3 mb-3">
              <p className="text-sm font-medium text-gray-700">
                {currentWord.meaning}
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-3 mb-4">
              <p className="text-gray-600 italic mb-1 text-xs">
                {currentWord.example}
              </p>
              <p className="text-gray-500 text-xs">
                {currentWord.translation}
              </p>
            </div>

            <div className="text-center mb-3">
              <p className="text-gray-600 font-medium text-sm">
                你现在掌握这个单词了吗？
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 复习操作按钮 */}
      <div className="flex space-x-3">
        <button
          onClick={handleKeepInReview}
          className="flex-1 bg-red-400 hover:bg-red-500 text-white py-3 px-4 rounded-xl font-bold transition-colors flex items-center justify-center space-x-1 shadow-lg text-sm"
        >
          <X size={16} />
          <span>还需练习</span>
        </button>
        
        <button
          onClick={() => handleMarkAsLearned(currentWord.id)}
          className="flex-1 bg-green-400 hover:bg-green-500 text-white py-3 px-4 rounded-xl font-bold transition-colors flex items-center justify-center space-x-1 shadow-lg text-sm"
        >
          <Check size={16} />
          <span>已掌握</span>
        </button>
      </div>
    </div>
  );
};

export default Review;