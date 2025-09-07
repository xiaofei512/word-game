import { useState } from 'react';
import { Volume2, RotateCcw, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

const WordCard = ({ word, onKnow, onDontKnow, onNext }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const handleCardClick = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      setShowButtons(true);
    }
  };

  const handleKnow = () => {
    onKnow(word.id);
    resetCard();
    onNext();
  };

  const handleDontKnow = () => {
    onDontKnow(word.id);
    resetCard();
    onNext();
  };

  const resetCard = () => {
    setIsFlipped(false);
    setShowButtons(false);
  };

  const playPronunciation = () => {
    // 使用 Web Speech API 进行发音
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word.word);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="perspective-1000 h-60">
      <motion.div
        className="relative w-full h-full cursor-pointer"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        style={{ transformStyle: "preserve-3d" }}
        onClick={handleCardClick}
      >
        {/* 正面 - 单词 */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-2xl shadow-xl border-4 border-black"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex flex-col justify-center items-center h-full p-6">
            <div className="text-center mb-4">
              <h2 className="text-3xl font-bold text-gray-900 mb-3 font-comic tracking-wide">
                {word.word}
              </h2>
              <p className="text-base text-gray-600 mb-4 font-medium">{word.phonetic}</p>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playPronunciation();
                }}
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-3 rounded-xl transition-colors duration-200 shadow-lg font-medium"
              >
                <Volume2 size={18} />
              </button>
            </div>
            
            <div className="mt-3 text-center">
              <p className="text-gray-500 text-xs mb-1">点击卡片查看释义</p>
              <div className="w-6 h-0.5 bg-gray-400 rounded-full mx-auto animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* 背面 - 释义和例句 */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-2xl shadow-xl border-4 border-black"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="flex flex-col justify-between h-full p-6">
            <div className="text-center flex-1 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-comic">
                {word.word}
              </h3>
              
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-base font-semibold text-gray-800">
                  {word.meaning}
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-700 mb-1 italic leading-relaxed">
                  {word.example}
                </p>
                <p className="text-xs text-gray-600">
                  {word.translation}
                </p>
              </div>
            </div>

            {showButtons && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex space-x-3 mt-4"
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDontKnow();
                  }}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
                >
                  <X size={18} />
                  <span>不认识</span>
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleKnow();
                  }}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
                >
                  <Check size={18} />
                  <span>认识</span>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WordCard;