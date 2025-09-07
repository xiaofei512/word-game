import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const AnimeSoundEffect = ({ text, show, onComplete, type = 'positive' }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onComplete) onComplete();
      }, 1500);
      
      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  const getEffectStyle = (type) => {
    switch (type) {
      case 'positive':
        return {
          color: 'text-green-400',
          bg: 'bg-green-100',
          border: 'border-green-300'
        };
      case 'negative':
        return {
          color: 'text-red-400',
          bg: 'bg-red-100',
          border: 'border-red-300'
        };
      case 'celebration':
        return {
          color: 'text-yellow-400',
          bg: 'bg-yellow-100',
          border: 'border-yellow-300'
        };
      case 'surprise':
        return {
          color: 'text-blue-400',
          bg: 'bg-blue-100',
          border: 'border-blue-300'
        };
      default:
        return {
          color: 'text-anime-pink',
          bg: 'bg-pink-100',
          border: 'border-pink-300'
        };
    }
  };

  const style = getEffectStyle(type);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ 
            opacity: 0, 
            scale: 0,
            y: 0
          }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            scale: [0, 1.2, 1, 0.8],
            y: [0, -30, -60, -80],
            rotate: [0, 10, -5, 0]
          }}
          transition={{ 
            duration: 1.5,
            times: [0, 0.2, 0.8, 1],
            ease: "easeOut"
          }}
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
        >
          <div className={`${style.bg} ${style.border} border-4 rounded-2xl px-6 py-3 shadow-xl transform`}>
            <div className={`text-3xl font-comic font-bold ${style.color}`}>
              {text}
            </div>
          </div>
          
          {/* 星星粒子效果 */}
          {type === 'celebration' && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    x: [0, Math.random() * 200 - 100],
                    y: [0, Math.random() * 200 - 100],
                    rotate: 360
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                  className="absolute text-2xl"
                  style={{
                    left: '50%',
                    top: '50%'
                  }}
                >
                  ⭐
                </motion.div>
              ))}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// 预定义的拟声词效果
export const soundEffects = {
  correct: { text: '叮～！', type: 'positive' },
  wrong: { text: '啪！', type: 'negative' },
  levelUp: { text: '噗哒！', type: 'celebration' },
  surprise: { text: '哇！', type: 'surprise' },
  perfect: { text: '完美～！', type: 'celebration' },
  great: { text: '棒～！', type: 'positive' },
  tryAgain: { text: '加油～', type: 'surprise' }
};

export default AnimeSoundEffect;