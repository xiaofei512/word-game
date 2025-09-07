import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Award, Star, Target, Calendar, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import wordManager from '../utils/wordManager';
import storage from '../utils/storage';

const Achievements = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [unlockedAchievements, setUnlockedAchievements] = useState([]);

  // 所有可能的成就定义
  const allAchievements = [
    {
      id: 'newbie',
      name: '词汇萌新',
      description: '学习了10个单词',
      icon: '🌟',
      color: 'bg-blue-400',
      requirement: 10,
      category: 'learning'
    },
    {
      id: 'apprentice',
      name: '单词学徒',
      description: '学习了50个单词',
      icon: '⭐',
      color: 'bg-green-400',
      requirement: 50,
      category: 'learning'
    },
    {
      id: 'knight',
      name: '单词骑士',
      description: '学习了100个单词',
      icon: '🏅',
      color: 'bg-yellow-400',
      requirement: 100,
      category: 'learning'
    },
    {
      id: 'master',
      name: '词汇大师',
      description: '学习了200个单词',
      icon: '👑',
      color: 'bg-purple-400',
      requirement: 200,
      category: 'learning'
    },
    {
      id: 'week_streak',
      name: '坚持一周',
      description: '连续学习7天',
      icon: '🔥',
      color: 'bg-orange-400',
      requirement: 7,
      category: 'streak'
    },
    {
      id: 'month_streak',
      name: '坚持一月',
      description: '连续学习30天',
      icon: '🚀',
      color: 'bg-red-400',
      requirement: 30,
      category: 'streak'
    },
    {
      id: 'quiz_master',
      name: '测试达人',
      description: '完成10次测试',
      icon: '🎯',
      color: 'bg-indigo-400',
      requirement: 10,
      category: 'quiz'
    },
    {
      id: 'perfect_score',
      name: '满分王者',
      description: '在一次测试中获得100%正确率',
      icon: '💯',
      color: 'bg-pink-400',
      requirement: 100,
      category: 'quiz'
    },
    {
      id: 'reviewer',
      name: '复习专家',
      description: '复习了50个错题',
      icon: '📚',
      color: 'bg-teal-400',
      requirement: 50,
      category: 'review'
    },
    {
      id: 'early_bird',
      name: '早起鸟儿',
      description: '在早上6-8点学习单词',
      icon: '🐦',
      color: 'bg-cyan-400',
      requirement: 1,
      category: 'time'
    }
  ];

  useEffect(() => {
    const progressStats = wordManager.getProgressStats();
    setStats(progressStats);
    
    const achievements = storage.getAchievements();
    setUnlockedAchievements(achievements);
  }, []);

  const getAchievementStatus = (achievement) => {
    const isUnlocked = unlockedAchievements.includes(achievement.id);
    
    if (isUnlocked) {
      return { status: 'unlocked', progress: 100 };
    }

    let currentValue = 0;
    
    switch (achievement.category) {
      case 'learning':
        currentValue = stats?.totalLearned || 0;
        break;
      case 'streak':
        currentValue = stats?.streakDays || 0;
        break;
      case 'quiz':
        // 这里可以添加测试次数统计
        currentValue = 0;
        break;
      case 'review':
        // 这里可以添加复习次数统计
        currentValue = 0;
        break;
      default:
        currentValue = 0;
    }

    const progress = Math.min((currentValue / achievement.requirement) * 100, 100);
    const status = progress >= 100 ? 'ready' : 'locked';
    
    return { status, progress, currentValue };
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'unlocked':
        return <Trophy className="text-yellow-400" size={20} />;
      case 'ready':
        return <Award className="text-green-400" size={20} />;
      default:
        return <Target className="text-gray-400" size={20} />;
    }
  };

  const getStatusText = (achievement, achievementStatus) => {
    switch (achievementStatus.status) {
      case 'unlocked':
        return '已解锁';
      case 'ready':
        return '可获得';
      default:
        return `${achievementStatus.currentValue} / ${achievement.requirement}`;
    }
  };

  if (!stats) {
    return (
      <div className="pb-6 pt-6 flex items-center justify-center px-4">
        <div className="text-white text-sm">加载中...</div>
      </div>
    );
  }

  const unlockedCount = unlockedAchievements.length;
  const totalCount = allAchievements.length;
  const progressPercentage = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="pb-6 pt-6 px-4">
      <div className="flex items-center mb-4">
        <button
          onClick={() => navigate('/')}
          className="text-white hover:text-anime-yellow transition-colors mr-3"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-comic font-bold text-white flex-1">我的成就</h1>
      </div>

      {/* 总体进度 */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg mb-4">
        <div className="text-center">
          <div className="text-4xl mb-3">{unlockedCount > 0 ? '🏆' : '🎯'}</div>
          <h2 className="text-lg font-comic font-bold text-gray-800 mb-2">
            成就收集进度
          </h2>
          <div className="text-2xl font-bold text-anime-pink mb-1">
            {unlockedCount} / {totalCount}
          </div>
          <div className="text-gray-600 mb-3 text-sm">
            完成度 {progressPercentage}%
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-anime-pink to-anime-yellow h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 成就分类 */}
      <div className="space-y-3">
        {/* 学习成就 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg">
          <div className="flex items-center mb-3">
            <Star className="text-anime-blue mr-2" size={20} />
            <h3 className="text-sm font-comic font-bold text-gray-800">学习成就</h3>
          </div>
          <div className="grid gap-2">
            {allAchievements
              .filter(achievement => achievement.category === 'learning')
              .map((achievement) => {
                const achievementStatus = getAchievementStatus(achievement);
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-lg border transition-all duration-200 ${
                      achievementStatus.status === 'unlocked'
                        ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300'
                        : achievementStatus.status === 'ready'
                        ? 'bg-gradient-to-r from-green-50 to-blue-50 border-green-300'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-8 h-8 rounded-full ${achievement.color} flex items-center justify-center text-sm`}>
                          {achievement.icon}
                        </div>
                        <div>
                          <h4 className="font-comic font-bold text-gray-800 text-xs">
                            {achievement.name}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {achievement.description}
                          </p>
                          {achievementStatus.status !== 'unlocked' && (
                            <div className="mt-1 w-20 bg-gray-200 rounded-full h-0.5">
                              <div 
                                className="bg-anime-blue h-0.5 rounded-full transition-all duration-500"
                                style={{ width: `${achievementStatus.progress}%` }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusIcon(achievementStatus.status)}
                        <div className="text-xs text-gray-500 mt-1">
                          {getStatusText(achievement, achievementStatus)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>

        {/* 坚持成就 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg">
          <div className="flex items-center mb-3">
            <Calendar className="text-anime-pink mr-2" size={20} />
            <h3 className="text-sm font-comic font-bold text-gray-800">坚持成就</h3>
          </div>
          <div className="grid gap-2">
            {allAchievements
              .filter(achievement => achievement.category === 'streak')
              .map((achievement) => {
                const achievementStatus = getAchievementStatus(achievement);
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-lg border transition-all duration-200 ${
                      achievementStatus.status === 'unlocked'
                        ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300'
                        : achievementStatus.status === 'ready'
                        ? 'bg-gradient-to-r from-green-50 to-blue-50 border-green-300'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-8 h-8 rounded-full ${achievement.color} flex items-center justify-center text-sm`}>
                          {achievement.icon}
                        </div>
                        <div>
                          <h4 className="font-comic font-bold text-gray-800 text-xs">
                            {achievement.name}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {achievement.description}
                          </p>
                          {achievementStatus.status !== 'unlocked' && (
                            <div className="mt-1 w-20 bg-gray-200 rounded-full h-0.5">
                              <div 
                                className="bg-anime-pink h-0.5 rounded-full transition-all duration-500"
                                style={{ width: `${achievementStatus.progress}%` }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusIcon(achievementStatus.status)}
                        <div className="text-xs text-gray-500 mt-1">
                          {getStatusText(achievement, achievementStatus)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>

        {/* 其他成就 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg">
          <div className="flex items-center mb-3">
            <Zap className="text-anime-yellow mr-2" size={20} />
            <h3 className="text-sm font-comic font-bold text-gray-800">特殊成就</h3>
          </div>
          <div className="grid gap-2">
            {allAchievements
              .filter(achievement => !['learning', 'streak'].includes(achievement.category))
              .map((achievement) => {
                const achievementStatus = getAchievementStatus(achievement);
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-lg border transition-all duration-200 ${
                      achievementStatus.status === 'unlocked'
                        ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300'
                        : 'bg-gray-50 border-gray-200 opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-8 h-8 rounded-full ${achievement.color} flex items-center justify-center text-sm`}>
                          {achievement.icon}
                        </div>
                        <div>
                          <h4 className="font-comic font-bold text-gray-800 text-xs">
                            {achievement.name}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusIcon(achievementStatus.status)}
                        <div className="text-xs text-gray-500 mt-1">
                          {achievementStatus.status === 'unlocked' ? '已解锁' : '待开放'}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;