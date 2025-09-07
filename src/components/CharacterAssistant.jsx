import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CharacterAssistant = ({ message, mood = 'happy', showTime = 3000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (showTime > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, showTime);
      
      return () => clearTimeout(timer);
    }
  }, [showTime]);

  const getCharacterEmoji = (mood) => {
    switch (mood) {
      case 'happy': return '😊';
      case 'excited': return '🤗';
      case 'proud': return '😌';
      case 'encouraging': return '💪';
      case 'surprised': return '😮';
      case 'thinking': return '🤔';
      default: return '😊';
    }
  };

  const getCharacterColor = (mood) => {
    switch (mood) {
      case 'happy': return 'bg-anime-pink';
      case 'excited': return 'bg-anime-yellow';
      case 'proud': return 'bg-purple-400';
      case 'encouraging': return 'bg-green-400';
      case 'surprised': return 'bg-blue-400';
      case 'thinking': return 'bg-gray-400';
      default: return 'bg-anime-pink';
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: -20 }}
        className="fixed bottom-24 right-4 z-50 max-w-xs"
      >
        <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-4 border-2 border-white/30">
          <div className="flex items-start space-x-3">
            <motion.div
              animate={{ 
                y: [0, -5, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className={`w-12 h-12 ${getCharacterColor(mood)} rounded-full flex items-center justify-center text-xl shadow-lg`}
            >
              {getCharacterEmoji(mood)}
            </motion.div>
            
            <div className="flex-1">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl p-3 relative shadow-lg"
              >
                <p className="text-gray-700 font-medium text-sm">
                  {message}
                </p>
                <div className="absolute -left-2 top-4 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[12px] border-r-white"></div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* 关闭按钮 */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute -top-2 -right-2 w-6 h-6 bg-red-400 text-white rounded-full text-xs hover:bg-red-500 transition-colors flex items-center justify-center"
        >
          ×
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default CharacterAssistant;