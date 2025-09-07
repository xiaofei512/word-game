import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Test from './pages/Test';
import Review from './pages/Review';
import Achievements from './pages/Achievements';
import Navbar from './components/Navbar';
import FloatingDecorations from './components/FloatingDecorations';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-anime-blue via-anime-pink to-anime-yellow relative overflow-hidden rounded-3xl shadow-2xl border-8 border-gray-800 phone-container">
          <FloatingDecorations />
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex-1 overflow-y-auto">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/test" element={<Test />} />
                <Route path="/review" element={<Review />} />
                <Route path="/achievements" element={<Achievements />} />
              </Routes>
            </div>
            <Navbar />
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
