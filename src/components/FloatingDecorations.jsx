import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const FloatingDecorations = () => {
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    // 只在客户端执行
    if (typeof window !== 'undefined') {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      
      const handleResize = () => {
        setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      };
      
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  // 创建装饰元素数组
  const decorations = [
    { id: 1, emoji: '✨', size: 'text-lg', delay: 0 },
    { id: 2, emoji: '⭐', size: 'text-xl', delay: 0.5 },
    { id: 3, emoji: '💫', size: 'text-sm', delay: 1 },
    { id: 4, emoji: '🌟', size: 'text-lg', delay: 1.5 },
    { id: 5, emoji: '💖', size: 'text-sm', delay: 2 },
    { id: 6, emoji: '🦄', size: 'text-xl', delay: 2.5 },
    { id: 7, emoji: '🌈', size: 'text-lg', delay: 3 },
    { id: 8, emoji: '🎀', size: 'text-sm', delay: 3.5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {decorations.map((decoration) => (
        <motion.div
          key={decoration.id}
          className={`absolute ${decoration.size} opacity-20`}
          initial={{
            x: Math.random() * windowSize.width,
            y: windowSize.height + 50,
            rotate: 0,
            scale: 0
          }}
          animate={{
            y: -50,
            rotate: 360,
            scale: [0, 1, 1, 0],
            x: Math.random() * windowSize.width
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: decoration.delay,
            ease: "linear"
          }}
          style={{
            left: Math.random() * 100 + '%',
          }}
        >
          {decoration.emoji}
        </motion.div>
      ))}
      
      {/* 额外的小星星 */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute text-xs opacity-10"
          initial={{
            x: Math.random() * windowSize.width,
            y: Math.random() * windowSize.height,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.1, 0.3, 0.1],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut"
          }}
        >
          ⭐
        </motion.div>
      ))}

      {/* 彩虹泡泡效果 */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`bubble-${i}`}
          className="absolute w-4 h-4 rounded-full opacity-20"
          style={{
            background: `hsl(${i * 60}, 70%, 80%)`,
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%'
          }}
          animate={{
            scale: [0.5, 1.5, 0.5],
            opacity: [0.2, 0.5, 0.2],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

export default FloatingDecorations;