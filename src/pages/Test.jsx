import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Target, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import QuizGame from '../components/QuizGame';
import wordManager from '../utils/wordManager';
import storage from '../utils/storage';

const Test = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    // 生成测试题目
    const quizQuestions = wordManager.generateQuizQuestions(10);
    setQuestions(quizQuestions);
  }, []);

  const handleAnswer = (isCorrect) => {
    const newAnswer = {
      questionId: questions[currentQuestion].id,
      correct: isCorrect,
      word: questions[currentQuestion].word
    };
    
    setAnswers(prev => [...prev, newAnswer]);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      // 正确答题获得积分
      const progress = storage.getUserProgress();
      storage.saveUserProgress({
        ...progress,
        points: progress.points + 5
      });
    } else {
      // 答错的单词加入错题本
      wordManager.markWordAsWrong(questions[currentQuestion].id);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    setShowResult(false);
    const quizQuestions = wordManager.generateQuizQuestions(10);
    setQuestions(quizQuestions);
  };

  const getScoreMessage = () => {
    const percentage = Math.round((score / questions.length) * 100);
    if (percentage >= 90) return { emoji: '🏆', message: '太棒了！你是单词大师！' };
    if (percentage >= 70) return { emoji: '🎉', message: '很好！继续保持！' };
    if (percentage >= 50) return { emoji: '👍', message: '不错！还有提升空间！' };
    return { emoji: '💪', message: '加油！多多练习会更好！' };
  };

  // 如果没有足够的已学单词，显示提示
  if (questions.length === 0) {
    return (
      <div className="pb-6 pt-6 px-4">
        <div className="flex items-center mb-5">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-anime-yellow transition-colors mr-3"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-comic font-bold text-white">单词测试</h1>
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg text-center">
          <Target size={36} className="mx-auto mb-3 text-gray-400" />
          <h2 className="text-lg font-comic font-bold text-gray-800 mb-2">
            还不能开始测试哦
          </h2>
          <p className="text-gray-600 mb-4 text-sm">
            你需要先学习至少4个单词才能开始测试
          </p>
          <button
            onClick={() => navigate('/learn')}
            className="bg-gradient-to-r from-anime-pink to-anime-yellow text-white py-2.5 px-5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-shadow text-sm"
          >
            去学习单词
          </button>
        </div>
      </div>
    );
  }

  if (!isStarted) {
    return (
      <div className="pb-6 pt-6 px-4">
        <div className="flex items-center mb-5">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-anime-yellow transition-colors mr-3"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-comic font-bold text-white">单词测试</h1>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg text-center">
          <Trophy size={48} className="mx-auto mb-3 text-anime-yellow" />
          <h2 className="text-lg font-comic font-bold text-gray-800 mb-3">
            准备好测试了吗？
          </h2>
          <div className="space-y-2 mb-4 text-gray-600 text-sm">
            <p>• 共 {questions.length} 道选择题</p>
            <p>• 测试你已学习的单词</p>
            <p>• 答对获得积分奖励</p>
            <p>• 错题会自动加入复习本</p>
          </div>
          
          <button
            onClick={() => setIsStarted(true)}
            className="bg-gradient-to-r from-anime-pink to-anime-yellow text-white py-3 px-6 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105"
          >
            开始测试 🚀
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const { emoji, message } = getScoreMessage();
    
    return (
      <div className="pb-6 pt-6 px-4">
        <div className="text-center mb-5">
          <h1 className="text-2xl font-comic font-bold text-white mb-2">
            {emoji} 测试完成！
          </h1>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg text-center mb-4">
          <div className="text-4xl mb-3">{emoji}</div>
          <h2 className="text-lg font-comic font-bold text-gray-800 mb-2">
            {message}
          </h2>
          
          <div className="bg-anime-yellow/20 rounded-xl p-4 mb-4">
            <div className="text-2xl font-bold text-anime-pink mb-1">
              {score} / {questions.length}
            </div>
            <div className="text-gray-600 text-sm">
              正确率 {Math.round((score / questions.length) * 100)}%
            </div>
          </div>

          {/* 答题详情 */}
          <div className="text-left mb-4">
            <h3 className="font-comic font-bold text-gray-800 mb-2 text-sm">答题详情：</h3>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {answers.map((answer, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-2 rounded-lg text-xs ${
                    answer.correct ? 'bg-green-100' : 'bg-red-100'
                  }`}
                >
                  <span className="font-medium">{answer.word}</span>
                  <span className={answer.correct ? 'text-green-600' : 'text-red-600'}>
                    {answer.correct ? '✓' : '✗'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleRestart}
              className="flex-1 bg-anime-blue text-white py-2.5 px-4 rounded-xl font-bold hover:bg-blue-500 transition-colors flex items-center justify-center text-sm"
            >
              <RefreshCw size={16} className="mr-1" />
              重新测试
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 bg-anime-pink text-white py-2.5 px-4 rounded-xl font-bold hover:bg-pink-500 transition-colors text-sm"
            >
              返回首页
            </button>
          </div>
        </div>

        {/* 错题复习提示 */}
        {answers.some(a => !a.correct) && (
          <button
            onClick={() => navigate('/review')}
            className="w-full bg-gradient-to-r from-red-400 to-pink-400 text-white py-2.5 px-5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-shadow text-sm"
          >
            去复习错题 📚
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="pb-20 pt-6 max-w-md mx-auto px-4">
      <div className="flex items-center mb-4">
        <button
          onClick={() => navigate('/')}
          className="text-white hover:text-anime-yellow transition-colors mr-3"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-comic font-bold text-white flex-1">单词测试</h1>
        <div className="text-white text-xs">
          {score} / {currentQuestion}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <QuizGame
            question={questions[currentQuestion]}
            onAnswer={handleAnswer}
            questionNumber={currentQuestion + 1}
            totalQuestions={questions.length}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Test;