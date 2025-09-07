import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, TestTube, RotateCcw, Trophy } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/learn', icon: BookOpen, label: '学习' },
    { path: '/test', icon: TestTube, label: '测试' },
    { path: '/review', icon: RotateCcw, label: '复习' },
    { path: '/achievements', icon: Trophy, label: '成就' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-sm border-t-2 border-anime-pink shadow-lg mt-auto">
      <div className="flex justify-around py-1 px-2">
        {navItems.map(({ path, icon: Icon, label }) => (
          <Link
            key={path}
            to={path}
            className={`flex flex-col items-center py-1 px-2 rounded-lg transition-all duration-300 ${
              location.pathname === path
                ? 'bg-anime-pink text-white shadow-md transform scale-105'
                : 'text-gray-600 hover:text-anime-pink hover:bg-anime-pink/10'
            }`}
          >
            <Icon size={20} className="mb-0.5" />
            <span className="text-xs font-comic font-medium">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;