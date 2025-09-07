import { useState } from 'react';
import { CheckCircle, XCircle, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimeSoundEffect, { soundEffects } from './AnimeSoundEffect';

const QuizGame = ({ question, onAnswer, questionNumber, totalQuestions }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [soundEffect, setSoundEffect] = useState({ show: false, text: '', type: 'positive' });

  const handleAnswerSelect = (answer) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    const correct = answer === question.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    // 显示音效
    if (correct) {
      setSoundEffect({ ...soundEffects.correct, show: true });
    } else {
      setSoundEffect({ ...soundEffects.wrong, show: true });
    }

    // 延迟调用回调，让用户看到结果
    setTimeout(() => {
      onAnswer(correct);
      resetQuiz();
    }, 1500);
  };

  const resetQuiz = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
  };

  const playPronunciation = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(question.word);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const getOptionClass = (option) => {
    if (!showResult) {
      return selectedAnswer === option
        ? 'bg-anime-blue text-white border-anime-blue'
        : 'bg-white hover:bg-anime-blue/10 border-gray-200 hover:border-anime-blue';
    }

    if (option === question.correctAnswer) {
      return 'bg-green-400 text-white border-green-400';
    }
    
    if (option === selectedAnswer && !isCorrect) {
      return 'bg-red-400 text-white border-red-400';
    }

    return 'bg-gray-100 text-gray-500 border-gray-200';
  };

  const getOptionIcon = (option) => {
    if (!showResult) return null;
    
    if (option === question.correctAnswer) {
      return <CheckCircle size={20} className="text-white" />;
    }
    
    if (option === selectedAnswer && !isCorrect) {
      return <XCircle size={20} className="text-white" />;
    }

    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-lg border-2 border-anime-pink"
    >
      {/* 题目头部 */}
      <div className="text-center mb-6">
        <div className="text-sm text-gray-500 mb-2">
          第 {questionNumber} 题 / 共 {totalQuestions} 题
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className="bg-gradient-to-r from-anime-pink to-anime-yellow h-2 rounded-full transition-all duration-300"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* 单词卡片样式的题目 */}
      <div className="bg-gradient-to-br from-anime-pink to-anime-yellow p-6 rounded-2xl mb-6 text-center">
        <div className="flex items-center justify-center space-x-3 mb-2">
          <h2 className="text-3xl font-comic font-bold text-white">
            {question.word}
          </h2>
          <button
            onClick={playPronunciation}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
          >
            <Volume2 size={20} />
          </button>
        </div>
        <p className="text-white/90 text-lg">{question.phonetic}</p>
      </div>

      {/* 问题 */}
      <div className="text-center mb-6">
        <h3 className="text-lg font-medium text-gray-800 mb-2">
          选择正确的中文意思：
        </h3>
      </div>

      {/* 选项 */}
      <div className="space-y-3 mb-6">
        <AnimatePresence>
          {question.options.map((option, index) => (
            <motion.button
              key={option}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleAnswerSelect(option)}
              disabled={showResult}
              className={`w-full p-4 rounded-2xl border-2 text-left font-medium transition-all duration-200 flex items-center justify-between ${getOptionClass(option)}`}
            >
              <span>{option}</span>
              {getOptionIcon(option)}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* 结果反馈 */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`text-center p-4 rounded-2xl ${
              isCorrect 
                ? 'bg-green-100 border-2 border-green-400' 
                : 'bg-red-100 border-2 border-red-400'
            }`}
          >
            <div className={`text-2xl mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {isCorrect ? '🎉 答对了！' : '😅 答错了'}
            </div>
            
            <div className="text-sm text-gray-600 space-y-1">
              <div><strong>正确答案：</strong>{question.correctAnswer}</div>
              <div className="italic">"{question.example}"</div>
              <div className="text-gray-500">{question.translation}</div>
            </div>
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
    </motion.div>
  );
};

export default QuizGame;