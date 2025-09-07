# 高考背单词 Web 应用（React + shadcn + 二次元风）

## 1. 产品定位
- 针对高考学生的**漫画风背单词工具**。  
- 核心目标：轻松学习 → 游戏化测试 → 逐步复习。  
- 无需注册，**所有数据存本地**。  

---

## 2. 技术栈
- **React + Vite/Next.js**（单页应用 SPA）  
- **shadcn/ui**（基础组件库）  
- **Tailwind CSS**（快速定制 UI）  
- **localStorage**（存储用户进度、错题本、积分等）  
- **Chart.js/Recharts**（做学习曲线 & 进度可视化）  

---

## 3. 主题风格（重点）
- **二次元漫画 UI 风格**：  
  - 配色：明快（天蓝、樱花粉、柠檬黄）+ 柔和背景。  
  - 字体：圆润 / 卡通感（如 Google Fonts 的 Nunito、Comic Neue）。  
  - 元素风格：  
    - **单词卡片** → 像漫画对话框，带描边 + “啪嗒”动画。  
    - **奖励动画** → 二次元拟声词（如「叮~」「噗哒！」气泡效果）。  
    - **角色引导**：一个二次元学伴角色（小助手），会提示“今天学 xx 个单词哦～”。  
  - 图标：使用 **lucide-react**，但二次元风格化（圆角 + 小表情）。  

---

## 4. 功能模块 UI 方案

### （1）主页
- 顶部：Logo + 学习进度条（漫画风横幅）。  
- 中间：  
  - “今日任务卡片” → 按钮进入学习模式。  
  - 学伴角色（对话框提示“快来学习吧”）。  
- 底部：功能导航栏（学习 / 测试 / 复习 / 成就）。  

### （2）学习模块
- 单词卡片 UI：  
  - 正面 → 单词 + 音标 + 发音按钮  
  - 翻转 → 中文释义 + 例句  
  - 卡片边框像漫画格子，翻转时带 **Framer Motion** 动画。  

- 小游戏（选择题 / 拼写题）：  
  - 每道题放在漫画气泡框里。  
  - 选择时有拟声词动画（“啪！”）。  

### （3）测试模块
- UI 风格类似**闯关战斗**：  
  - 每答对 → HP +10，错误 → 学伴角色被“击中”但给出提示。  
  - 用漫画对话框显示反馈（“不错哦~”“再想想！”）。  

### （4）复习模块
- “错题本” → UI 像图鉴/收藏册，翻页展示需要复习的单词。  
- 提醒 → 漫画角色冒泡提示：“这些词该复习啦~”。  

### （5）激励系统
- 成就 UI：  
  - 漫画风徽章（如「词汇萌新」「单词骑士」「词霸」）。  
- 动画：获得成就时，屏幕上出现二次元气泡特效（“噗哒！”）。  

---

## 5. React 组件结构（示例）

```
src/
 ├─ components/
 │   ├─ WordCard.jsx          # 单词卡片（翻转效果）
 │   ├─ QuizGame.jsx          # 小测验模块
 │   ├─ ProgressBar.jsx       # 学习进度条
 │   ├─ CharacterAssistant.jsx # 二次元学伴
 │   ├─ AchievementBadge.jsx  # 成就徽章
 │   └─ Navbar.jsx            # 底部导航
 │
 ├─ pages/
 │   ├─ Home.jsx
 │   ├─ Learn.jsx
 │   ├─ Test.jsx
 │   ├─ Review.jsx
 │   └─ Achievements.jsx
 │
 ├─ utils/
 │   ├─ storage.js   # localStorage 读写
 │   └─ words.json   # 内置词库
 │
 └─ App.jsx
```

---

## 6. localStorage 数据结构（React 读取用）

```json
{
  "userProgress": {
    "streakDays": 5,
    "totalLearned": 260,
    "points": 540
  },
  "todayWords": [101, 102, 103],
  "wordStatus": {
    "101": { "learned": true, "reviewCount": 2, "lastReviewed": "2025-09-06" },
    "102": { "learned": false }
  },
  "wrongWords": [102, 200],
  "achievements": ["newbie", "knight"]
}
```

---

## 7. 动画效果
- 使用 **Framer Motion**：  
  - 卡片翻转  
  - 成就解锁的弹出  
  - 选择题点击时的抖动 / 缩放  
- 拟声词动画：SVG + Motion（如“啪！”“叮！”漫画气泡浮动消失）。  

---

## 8. MVP 范围
✅ 首页 + 今日任务  
✅ 单词卡片（学习模式）  
✅ 小测（选择题）  
✅ 错题本  
✅ 积分 & 简单成就  

（迭代再加二次元角色助手、拟声词动画、漫画主题美化）  
