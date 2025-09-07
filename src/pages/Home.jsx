import { Link } from 'react-router-dom';
import { BookOpen, Zap, Target, TrendingUp, Award } from 'lucide-react';
import { useEffect, useState } from 'react';
import wordManager from '../utils/wordManager';

const Home = () => {
  const [stats, setStats] = useState(null);
  const [motivationMessage, setMotivationMessage] = useState('今天也要努力学习哦～加油！');

  useEffect(() => {
    // 获取学习统计数据
    const progressStats = wordManager.getProgressStats();
    setStats(progressStats);

    // 根据进度设置激励话语
    const messages = [
      '今天也要努力学习哦～加油！',
      '你已经很棒了！继续保持～',
      '每天进步一点点，加油！',
      '学习路上有我陪伴～',
      '相信自己，你一定可以的！'
    ];
    
    if (progressStats.todayLearned > 0) {
      setMotivationMessage(`今天已经学了${progressStats.todayLearned}个单词，真棒！`);
    } else {
      setMotivationMessage(messages[Math.floor(Math.random() * messages.length)]);
    }
  }, []);

  if (!stats) {
    return (
      <div className="pb-20 pt-8 flex items-center justify-center">
        <div className="text-white text-lg">加载中...</div>
      </div>
    );
  }

  const progressPercentage = stats.todayTarget > 0 ? 
    Math.round((stats.todayLearned / stats.todayTarget) * 100) : 0;

  return (
    <div className="pb-6 pt-6 px-4">
      {/* 标题区域 */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-comic font-bold text-white mb-2 float-animation">
          高考背单词
        </h1>
        <p className="text-white/80 text-base">轻松学习，快乐进步！</p>
        
        {/* 总体进度显示 */}
        <div className="mt-4 flex justify-center space-x-8 text-white/90">
          <div className="text-center">
            <div className="text-lg font-bold">{stats.totalLearned}</div>
            <div className="text-xs opacity-80">已学单词</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">{stats.points}</div>
            <div className="text-xs opacity-80">积分</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">{stats.streakDays}</div>
            <div className="text-xs opacity-80">连续天数</div>
          </div>
        </div>
      </div>

      {/* 二次元角色区域 */}
      <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-5 border-2 border-white/30">
        <div className="flex items-start space-x-3">
          <div className="w-12 h-12 bg-anime-pink rounded-full flex items-center justify-center text-xl float-animation flex-shrink-0">
            😊
          </div>
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-xl p-3 relative shadow-lg">
              <p className="text-gray-700 text-sm font-medium">{motivationMessage}</p>
              <div className="absolute -left-1 top-3 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[8px] border-r-white"></div>
            </div>
          </div>
        </div>
      </div>

      {/* 今日任务卡片 */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 mb-5 shadow-lg border-2 border-anime-yellow">
        <h2 className="text-lg font-comic font-bold text-gray-800 mb-3 flex items-center">
          <Target className="mr-2 text-anime-pink" size={20} />
          今日学习目标
        </h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm">学习新单词</span>
            <span className="text-anime-pink font-bold text-sm">
              {stats.todayLearned}/{stats.todayTarget}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-anime-pink to-anime-yellow h-2 rounded-full transition-all duration-500" 
              style={{width: `${Math.min(progressPercentage, 100)}%`}}
            ></div>
          </div>
          {progressPercentage >= 100 && (
            <div className="text-center text-green-600 font-medium text-sm">
              🎉 今日目标已完成！太棒了！
            </div>
          )}
        </div>
        
        <Link 
          to="/learn"
          className="block mt-4 bg-gradient-to-r from-anime-pink to-anime-yellow text-white py-2.5 px-5 rounded-xl text-center font-bold text-sm transform hover:scale-105 transition-transform duration-200 shadow-lg"
        >
          开始学习 ✨
        </Link>
      </div>

      {/* 功能快捷入口 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Link 
          to="/test"
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200 border-2 border-anime-blue"
        >
          <div className="text-center">
            <Zap className="mx-auto mb-2 text-anime-blue" size={32} />
            <h3 className="font-comic font-bold text-gray-800 mb-1">小测验</h3>
            <p className="text-gray-600 text-sm">检验学习效果</p>
            {stats.totalLearned >= 10 && (
              <div className="mt-2 bg-anime-blue/10 text-anime-blue text-xs px-2 py-1 rounded-full">
                可用
              </div>
            )}
          </div>
        </Link>

        <Link 
          to="/review"
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200 border-2 border-anime-yellow"
        >
          <div className="text-center">
            <BookOpen className="mx-auto mb-2 text-anime-yellow" size={32} />
            <h3 className="font-comic font-bold text-gray-800 mb-1">错题本</h3>
            <p className="text-gray-600 text-sm">复习错误单词</p>
            {stats.wrongWordsCount > 0 && (
              <div className="mt-2 bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                {stats.wrongWordsCount}题待复习
              </div>
            )}
          </div>
        </Link>
      </div>

      {/* 成就快捷入口 */}
      <Link 
        to="/achievements"
        className="block bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow duration-200"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Award className="mr-3" size={20} />
            <div>
              <h3 className="font-comic font-bold text-sm">我的成就</h3>
              <p className="text-xs opacity-90">查看学习成果</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold">{stats.achievementsCount}</div>
            <div className="text-xs opacity-90">个成就</div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Home;