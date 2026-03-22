import React, { useState, useEffect } from 'react'; // Added useEffect for timer logic
import {
  Home, CalendarDays, Target, BookOpen, Clock,
  AlertTriangle, WashingMachine, Receipt, Tags, PlusCircle,
  ChevronLeft, CheckCircle2, Play, Timer,
  MapPin, ChefHat, Coffee, Gamepad2,
  Search, Sparkles, Droplets, ThermometerSun, Stethoscope,
  Video, MoreHorizontal, MessageCircle, Compass, Image as ImageIcon,
  User, Users, Settings, Bell, Shield, Wind, Moon, Camera, Check, Flame,
  Send, PieChart, TrendingUp, ArrowDownRight, Phone, Mic, Activity, Calendar,
  Zap, Brain, HeartPulse // New mindfulness icons!
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedTask, setSelectedTask] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]); // NEW: Tracks checked boxes
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Maya Patel',
    email: 'maya.p@ucl.ac.uk',
    phone: '+44 7700 900077',
    profilePic: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=256&h=256&q=80'
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  // NEW STATES: For Finance Page & Chatbot
  const [isFinanceOpen, setIsFinanceOpen] = useState(false);
  const [isAttendanceOpen, setIsAttendanceOpen] = useState(false); // NEW STATE
  const [selectedChat, setSelectedChat] = useState(null);
  const [botMessages, setBotMessages] = useState([
    { id: 1, text: "Hi Maya! I'm your Uni Support Bot. Are you feeling stressed about deadlines, or just looking for some quick advice today?", sender: 'bot' }
  ]);
  // NEW MINDFULNESS STATES
  const [isMindfulnessOpen, setIsMindfulnessOpen] = useState(false);
  const [mindfulnessTimer, setMindfulnessTimer] = useState(60); // 60 seconds
  const [isMindfulnessRunning, setIsMindfulnessRunning] = useState(false);
  const [mindfulnessGuidance, setMindfulnessGuidance] = useState('Breathe in...');

  // --- TIMER & GUIDANCE LOGIC FOR MINDFUL MOMENT ---
  useEffect(() => {
    let timerInterval;
    if (isMindfulnessRunning && mindfulnessTimer > 0) {
      timerInterval = setInterval(() => {
        setMindfulnessTimer(prev => {
          const newTime = prev - 1;

          // --- Dynamic Guidance Based on Seconds Remaining ---
          // Simulating a simple 4-4-4-4 rhythm for an MVP
          if (newTime <= 0) {
            setMindfulnessGuidance('Focus Time ✨');
            setIsMindfulnessRunning(false);
            return 0;
          }
          if (newTime % 8 < 4) {
            setMindfulnessGuidance('Breathe in...');
          } else {
            setMindfulnessGuidance('Breathe out...');
          }
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(timerInterval);
    }
    return () => clearInterval(timerInterval); // Cleanup on pause/close
  }, [isMindfulnessRunning, mindfulnessTimer]);

  // --- COMPONENT: One Minute Mindfulness View (Apple/Headspace Style) ---
  const MindfulnessView = () => {
    // Calculate the percentage for the circular progress ring
    const progress = (mindfulnessTimer / 60) * 100;

    return (
      // BUG FIX: Removed 'h-full flex flex-col' so the page can scroll naturally without squishing the timer
      <div className="animate-in slide-in-from-bottom-8 duration-300 space-y-6 pb-6 relative z-30 bg-[#f8f9fa]">

        {/* Header & Back Button */}
        <div className="flex items-center gap-3 mb-2 bg-white/60 p-3 rounded-full shadow-inner ring-1 ring-white/50 backdrop-blur-lg">
          <button
            onClick={() => {
              setIsMindfulnessOpen(false);
              setIsMindfulnessRunning(false);
              setMindfulnessTimer(60);
            }}
            className="p-2.5 text-sky-500 hover:bg-sky-50 rounded-full transition-colors bg-white shadow-sm active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">One Minute Reset</h2>
        </div>

        {/* APPLE-STYLE TIMER BLOCK */}
        {/* Added min-h-[60vh] so it takes up exactly 60% of the phone screen natively */}
        <div className="bg-gradient-to-br from-sky-400 to-indigo-500 rounded-3xl p-6 shadow-xl text-white text-center flex flex-col items-center justify-center gap-6 relative overflow-hidden min-h-[60vh]">

          <h3 className="text-3xl font-medium tracking-wide mb-2">{mindfulnessGuidance}</h3>

          {/* Apple-Style Circular Progress Ring */}
          <div className="relative flex items-center justify-center w-64 h-64 mb-4">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90 drop-shadow-lg">
              {/* Subtle Background Track */}
              <circle cx="128" cy="128" r="116" stroke="currentColor" strokeWidth="3" fill="transparent" className="text-white/20" />
              {/* Animated Foreground Ring */}
              <circle
                cx="128" cy="128" r="116"
                stroke="currentColor"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray="100"
                strokeDashoffset={100 - progress}
                strokeLinecap="round"
                className="text-white transition-all duration-1000 ease-linear"
                pathLength="100"
              />
            </svg>

            {/* Countdown Text inside the ring */}
            <div className="text-6xl font-light tracking-tighter tabular-nums drop-shadow-md">
              0:{mindfulnessTimer.toString().padStart(2, '0')}
            </div>
          </div>

          {/* Controls */}
          <button
            onClick={() => setIsMindfulnessRunning(!isMindfulnessRunning)}
            className={`flex items-center gap-3 px-8 py-4 rounded-full font-bold shadow-xl active:scale-95 transition-all text-lg ${isMindfulnessRunning ? 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md' : 'bg-white text-sky-600'}`}
          >
            {isMindfulnessRunning ? <Clock className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            {isMindfulnessRunning ? 'Pause' : 'Start Reseting'}
          </button>
        </div>

        {/* Categories / Options Section */}
        <h3 className="text-lg font-bold text-gray-900 px-1 mt-8">Explore More</h3>
        <div className="space-y-6">

          {/* Breathing Techniques */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">Breathing Techniques</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: '478', icon: <Wind className="w-5 h-5 text-emerald-500" />, title: '4-7-8 Breathing', desc: 'Relaxing breath pattern.', bg: 'bg-emerald-50' },
                { id: 'box', icon: <Zap className="w-5 h-5 text-indigo-500" />, title: 'Box Breathing', desc: 'Focus & calm under pressure.', bg: 'bg-indigo-50' },
                { id: 'equal', icon: <Activity className="w-5 h-5 text-rose-500" />, title: 'Equal Breathing', desc: 'Balances nervous system.', bg: 'bg-rose-50' }
              ].map(item => (
                <div key={item.id} className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm border border-gray-100 hover:border-sky-100 transition-colors cursor-pointer active:scale-95">
                  <div className={`p-2.5 rounded-xl ${item.bg} shrink-0`}>{item.icon}</div>
                  <div><p className="font-semibold text-sm text-gray-900 leading-tight">{item.title}</p><p className="text-[10px] text-gray-500 mt-0.5">{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>

          {/* SOS & Sleep */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">SOS & Sleep</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'panic', icon: <HeartPulse className="w-5 h-5 text-rose-500" />, title: 'Mid-night Panic', desc: 'Audio SOS call for anxiety.', bg: 'bg-rose-50' },
                { id: 'cantsleep', icon: <Moon className="w-5 h-5 text-blue-500" />, title: 'Can\'t Sleep', desc: 'Calming wind-down audio.', bg: 'bg-blue-50' },
                { id: 'sleeproutine', icon: <Activity className="w-5 h-5 text-emerald-500" />, title: 'Sleep Routine', desc: '10 min daily practice.', bg: 'bg-emerald-50' }
              ].map(item => (
                <div key={item.id} className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm border border-gray-100 hover:border-sky-100 transition-colors cursor-pointer active:scale-95">
                  <div className={`p-2.5 rounded-xl ${item.bg} shrink-0`}>{item.icon}</div>
                  <div><p className="font-semibold text-sm text-gray-900 leading-tight">{item.title}</p><p className="text-[10px] text-gray-500 mt-0.5">{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Practices */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">Quick Practices</h4>
            {[
              { id: 'bodyscan', icon: <User className="w-5 h-5 text-indigo-500" />, title: '5 Min Body Scan', desc: 'Mindful physical awareness.', bg: 'bg-indigo-50' },
              { id: 'grounding', icon: <Brain className="w-5 h-5 text-emerald-500" />, title: '5-4-3-2-1 Grounding', desc: 'Focus through senses.', bg: 'bg-emerald-50' },
              { id: 'mindfuleating', icon: <ChefHat className="w-5 h-5 text-orange-500" />, title: 'Mindful Eating', desc: '1 min lunch appreciation.', bg: 'bg-orange-50' }
            ].map(item => (
              <div key={item.id} className="bg-white rounded-3xl p-4 flex items-center gap-4 shadow-sm border border-gray-100 mb-3 hover:border-sky-100 transition-colors cursor-pointer active:scale-95">
                <div className={`p-3 rounded-2xl ${item.bg} shrink-0 text-3xl`}>{item.icon}</div>
                <div><p className="font-semibold text-gray-900 leading-tight">{item.title}</p><p className="text-sm text-gray-500 mt-0.5">{item.desc}</p></div>
                <ChevronLeft className="w-5 h-5 text-gray-300 rotate-180 ml-auto" />
              </div>
            ))}
          </div>

        </div>
      </div>
    );
  };

  // --- COMPONENT: Detailed Attendance View (Apple Health Style) ---
  const AttendanceView = () => (
    <div className="animate-in slide-in-from-bottom-8 duration-300 space-y-6 pb-6 relative z-30 bg-[#f8f9fa] min-h-full">
      <button
        onClick={() => setIsAttendanceOpen(false)}
        className="flex items-center text-gray-500 hover:text-gray-900 transition-colors bg-white px-4 py-2 rounded-full shadow-sm w-fit active:scale-95 mb-2"
      >
        <ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard
      </button>

      {/* Main Stat Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4 text-blue-500 font-bold uppercase tracking-wider text-xs">
          <Activity className="w-5 h-5" /> Overall Attendance
        </div>
        <div className="flex items-end gap-2 mb-2">
          <span className="text-6xl font-bold text-gray-900 tracking-tight">80<span className="text-3xl text-gray-400">%</span></span>
        </div>
        <p className="text-sm text-gray-500 mb-6">Down 5% from last month. You've missed 4 lectures this term.</p>

        {/* Trend Graph */}
        <div className="h-32 w-full flex items-end justify-between gap-2 border-b border-gray-100 pb-2">
          {/* Simulated bar chart heights */}
          {[100, 90, 100, 60, 80, 100, 50, 80].map((h, i) => (
            <div key={i} className="w-full bg-blue-50 rounded-t-md relative flex flex-col justify-end" style={{ height: '100%' }}>
              <div className={`w-full rounded-t-md transition-all duration-500 ${h < 70 ? 'bg-rose-400' : 'bg-blue-500'}`} style={{ height: `${h}%` }}></div>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
          <span>Week 1</span><span>Week 4</span><span>Week 8</span>
        </div>
      </div>

      {/* Insights / Highlights */}
      <h3 className="text-lg font-bold text-gray-900 px-1">Highlights</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <Calendar className="w-6 h-6 text-rose-500 mb-3" />
          <p className="text-xs text-gray-500 font-medium mb-1">Most Missed</p>
          <p className="font-bold text-gray-900 text-sm leading-tight">9:00 AM<br />Macroeconomics</p>
        </div>
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <Sparkles className="w-6 h-6 text-emerald-500 mb-3" />
          <p className="text-xs text-gray-500 font-medium mb-1">Best Attendance</p>
          <p className="font-bold text-gray-900 text-sm leading-tight">2:00 PM<br />Modern History</p>
        </div>
      </div>

      {/* Calendar History List */}
      <h3 className="text-lg font-bold text-gray-900 px-1 mt-6">Recent Absences</h3>
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-rose-500"></div>
            <div>
              <p className="font-bold text-gray-900 text-sm">Macroeconomics</p>
              <p className="text-xs text-gray-500">Tuesday, Oct 14 • 9:00 AM</p>
            </div>
          </div>
        </div>
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-rose-500"></div>
            <div>
              <p className="font-bold text-gray-900 text-sm">Data Analysis Lab</p>
              <p className="text-xs text-gray-500">Friday, Oct 10 • 11:00 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // --- COMPONENT: Detailed Finance View ---
  const FinanceView = () => (
    <div className="animate-in slide-in-from-bottom-8 duration-300 space-y-6 pb-6 relative z-30 bg-[#f8f9fa] min-h-full">
      <button
        onClick={() => setIsFinanceOpen(false)}
        className="flex items-center text-gray-500 hover:text-gray-900 transition-colors bg-white px-4 py-2 rounded-full shadow-sm w-fit active:scale-95 mb-2"
      >
        <ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard
      </button>

      <div className="bg-gradient-to-br from-emerald-400 to-green-500 rounded-3xl p-6 shadow-lg text-white">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-white/20 p-2.5 rounded-2xl"><PieChart className="w-6 h-6 text-white" /></div>
          <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1.5 rounded-full">March Overview</span>
        </div>
        <h2 className="text-white/80 text-sm font-medium mb-1">Total Balance Left</h2>
        <div className="text-5xl font-bold mb-1 tracking-tight">£214.50</div>
        <p className="text-sm text-emerald-50 mb-6">Of your £400 monthly allowance.</p>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-emerald-100">
            <span>Monthly Target £400</span><span>53% Remaining</span>
          </div>
          <div className="w-full bg-black/10 rounded-full h-2">
            <div className="bg-white rounded-full h-2 w-[47%]"></div>
          </div>
        </div>
      </div>

      <section>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Where your money went</h3>
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1"><span className="font-bold text-gray-700">Groceries</span><span className="font-bold text-gray-900">£85.00</span></div>
            <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-blue-400 rounded-full h-2 w-[60%]"></div></div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1"><span className="font-bold text-gray-700">Social & Eating Out</span><span className="font-bold text-gray-900">£52.50</span></div>
            <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-orange-400 rounded-full h-2 w-[35%]"></div></div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1"><span className="font-bold text-gray-700">Laundry & Admin</span><span className="font-bold text-gray-900">£18.00</span></div>
            <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-purple-400 rounded-full h-2 w-[15%]"></div></div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2.5 rounded-xl"><ArrowDownRight className="w-5 h-5 text-blue-500" /></div>
              <div><h4 className="font-bold text-gray-900">Tesco Extra</h4><p className="text-xs text-gray-500">Groceries • Today</p></div>
            </div>
            <span className="font-bold text-gray-900">-£14.20</span>
          </div>
          <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="bg-orange-50 p-2.5 rounded-xl"><ArrowDownRight className="w-5 h-5 text-orange-500" /></div>
              <div><h4 className="font-bold text-gray-900">Nando's</h4><p className="text-xs text-gray-500">Social • Yesterday</p></div>
            </div>
            <span className="font-bold text-gray-900">-£18.50</span>
          </div>
          <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-50 p-2.5 rounded-xl"><TrendingUp className="w-5 h-5 text-emerald-500" /></div>
              <div><h4 className="font-bold text-gray-900">Splitwise (Tom)</h4><p className="text-xs text-gray-500">Refund • Tuesday</p></div>
            </div>
            <span className="font-bold text-emerald-500">+£5.00</span>
          </div>
        </div>
      </section>
    </div>
  );
  // --- COMPONENT: Home Dashboard (Redesigned UI) ---
  const HomeView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* 1. Duolingo-Style Streak Card (MOVED TO TOP) */}
      <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col gap-5 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full blur-3xl -translate-y-10 translate-x-10"></div>

        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-orange-400 to-amber-500 p-3 rounded-2xl shadow-md">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">6 Day Streak!</h2>
              <p className="text-xs text-gray-500 font-medium">You're on fire, {userData.name.split(' ')[0]}! Keep it up.</p>
            </div>
          </div>
        </div>

        {/* Visual Days Array */}
        <div className="flex justify-between items-center relative z-10 bg-gray-50 p-3 rounded-2xl border border-gray-100">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${i < 5 ? 'bg-orange-100 text-orange-600' : i === 5 ? 'bg-gradient-to-br from-orange-400 to-amber-500 text-white shadow-md ring-4 ring-orange-50 scale-110' : 'bg-white text-gray-300 border border-gray-200'}`}>
                {i < 5 ? <Check className="w-4 h-4" /> : i === 5 ? <Flame className="w-4 h-4 fill-current" /> : day}
              </div>
              <span className={`text-[10px] font-bold ${i === 5 ? 'text-orange-600' : 'text-gray-400'}`}>{day}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Financial Overview */}
      <section
        onClick={() => setIsFinanceOpen(true)}
        className="bg-gradient-to-br from-emerald-400 to-green-500 rounded-3xl p-6 shadow-lg text-white cursor-pointer active:scale-95 transition-transform group relative overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-8 translate-x-8"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-1">
            <h2 className="text-white/80 text-sm font-medium">Available Budget</h2>
            <div className="bg-black/10 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 group-hover:bg-black/20 transition-colors">
              Details <ChevronLeft className="w-3 h-3 rotate-180" />
            </div>
          </div>
          <div className="text-5xl font-bold mb-3 tracking-tight">£45.50</div>
          <p className="text-sm text-emerald-50 mb-5 leading-relaxed">
            Safe to spend this week! You saved £12 compared to last week.
          </p>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-emerald-100">
              <span>Week Progress</span><span>60%</span>
            </div>
            <div className="w-full bg-black/10 rounded-full h-2">
              <div className="bg-white rounded-full h-2 w-[60%]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Visual Performance & Stats */}
      <section className="grid grid-cols-2 gap-4">
        {/* Attendance Widget (Now Clickable!) */}
        <div
          onClick={() => setIsAttendanceOpen(true)}
          className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all cursor-pointer active:scale-95 group"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="bg-blue-50 p-2.5 rounded-2xl">
              <BookOpen className="w-5 h-5 text-blue-500" />
            </div>
            <span className="bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-1 rounded-full">-5%</span>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Attendance</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-gray-900">80%</span>
            </div>
            <svg viewBox="0 0 100 30" className="w-full h-8 mt-2 overflow-visible">
              <path d="M0,5 C20,5 30,15 50,12 C70,9 80,25 100,28" fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
              <circle cx="100" cy="28" r="4" className="fill-rose-500 animate-pulse" />
            </svg>
          </div>
        </div>

        {/* Focus Time Widget */}
        <div onClick={() => setActiveTab('focus')} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all cursor-pointer group active:scale-95">
          <div className="flex justify-between items-start mb-2">
            <div className="bg-indigo-50 p-2.5 rounded-2xl">
              <Target className="w-5 h-5 text-indigo-500" />
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Focus Time</p>
            <p className="text-[10px] text-gray-500 mb-2 leading-tight">Deep work this week.</p>
            <div className="flex items-baseline gap-1 mb-3">
              <span className="text-2xl font-bold text-gray-900">4h</span>
              <span className="text-sm font-bold text-gray-400">15m</span>
            </div>
            <div className="text-indigo-500 font-semibold text-[10px] flex items-center gap-1 group-hover:translate-x-1 transition-transform uppercase tracking-wider">
              Break it down <ChevronLeft className="w-3 h-3 rotate-180" />
            </div>
          </div>
        </div>
      </section>

      {/* Mindful Moment Widget (Now Functional!) */}
      <section>
        <button
          onClick={() => {
            setIsMindfulnessOpen(true);
            setIsMindfulnessRunning(false);
            setMindfulnessTimer(60); // Reset timer on opening
            setMindfulnessGuidance('Breathe in...'); // Reset guidance
          }}
          className="w-full bg-gradient-to-r from-sky-100 to-indigo-100 rounded-3xl p-4 shadow-sm border border-white flex items-center justify-between cursor-pointer active:scale-95 transition-transform text-left"
        >
          <div className="flex items-center gap-4">
            <div className="bg-white p-3 rounded-full shadow-sm">
              <Wind className="w-6 h-6 text-sky-500" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">1-Min Reset</h3>
              <p className="text-xs text-gray-500 font-medium">Clear your mind before studying.</p>
            </div>
          </div>
          <Play className="w-8 h-8 text-sky-400 fill-sky-100 mr-2" />
        </button>
      </section>

      {/* 4. Today's Goals & Up Next */}
      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Today's Goals</h3>
          <div className="bg-white rounded-3xl p-3 shadow-sm border border-gray-100 space-y-1">
            <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group">
              <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-emerald-400 transition-colors shrink-0"></div>
              <span className="text-sm font-medium text-gray-700">Read Macroeconomics Ch. 4</span>
            </div>
            <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group">
              <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-emerald-400 transition-colors shrink-0"></div>
              <span className="text-sm font-medium text-gray-700">Buy dish soap & pasta</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Up Next</h3>
          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-rose-50 p-3 rounded-xl mr-4"><Clock className="w-5 h-5 text-rose-400" /></div>
              <div>
                <h4 className="font-semibold text-gray-900">History Essay Draft</h4>
                <p className="text-xs text-rose-400 font-medium mt-0.5">Due in 2 days</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-amber-50 p-3 rounded-xl mr-4"><AlertTriangle className="w-5 h-5 text-amber-500" /></div>
              <div>
                <h4 className="font-semibold text-gray-900">Rent Payment</h4>
                <p className="text-xs text-amber-500 font-medium mt-0.5">Due Friday</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );

  // --- COMPONENT: Schedule Tab (Fixed Timeline) ---
  const ScheduleView = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      <div className="flex bg-white p-1 rounded-full shadow-sm border border-gray-100 mb-6">
        <button className="flex-1 bg-gray-900 text-white text-sm font-bold py-2.5 rounded-full shadow-sm">Today</button>
        <button className="flex-1 text-gray-500 text-sm font-medium py-2.5 rounded-full hover:text-gray-900 transition-colors">Tomorrow</button>
      </div>

      {/* FIXED TIMELINE STRUCTURE */}
      <div className="relative pl-16 pr-2 space-y-8 pb-8">
        {/* The Continuous Vertical Line */}
        <div className="absolute left-[63px] top-4 bottom-0 w-[2px] bg-gray-200"></div>

        {/* Past Event */}
        <div className="relative">
          <div className="absolute -left-16 w-12 text-right mt-1"><span className="text-xs font-bold text-gray-400">09:00</span></div>
          <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-gray-300 ring-4 ring-[#f8f9fa] z-10"></div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 opacity-60">
            <h4 className="font-bold text-gray-600 line-through decoration-gray-300">Intro to Macroeconomics</h4>
          </div>
        </div>

        {/* Current Event */}
        <div className="relative">
          <div className="absolute -left-16 w-12 text-right mt-1">
            <span className="text-xs font-bold text-indigo-600 block">11:30</span>
            <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider block mt-0.5">Now</span>
          </div>
          <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-indigo-100 animate-pulse z-10"></div>
          <div className="bg-indigo-50 rounded-2xl p-4 border border-indigo-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
            <h4 className="font-bold text-indigo-900 mb-1">Seminar: Modern History</h4>
            <p className="text-xs text-indigo-700 font-medium mb-3">Bring your essay draft notes!</p>
            <div className="flex items-center gap-2 text-xs text-indigo-600 bg-white/60 w-fit px-2 py-1 rounded-md">
              <Video className="w-3 h-3" /> Zoom Link
            </div>
          </div>
        </div>

        {/* Future Event: Dinner */}
        <div className="relative">
          <div className="absolute -left-16 w-12 text-right mt-1"><span className="text-xs font-bold text-gray-500">18:00</span></div>
          <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-white border-2 border-gray-300 ring-4 ring-[#f8f9fa] z-10"></div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="bg-orange-50 p-2.5 rounded-xl shrink-0"><ChefHat className="w-5 h-5 text-orange-500" /></div>
            <div>
              <h4 className="font-bold text-gray-900">Budget Batch Cooking</h4>
              <p className="text-xs text-gray-500 mt-0.5">Block B Kitchen.</p>
            </div>
          </div>
        </div>

        {/* Future Event: Society */}
        <div className="relative">
          <div className="absolute -left-16 w-12 text-right mt-1"><span className="text-xs font-bold text-gray-500">20:30</span></div>
          <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-white border-2 border-gray-300 ring-4 ring-[#f8f9fa] z-10"></div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="bg-purple-50 p-2.5 rounded-xl shrink-0"><Gamepad2 className="w-5 h-5 text-purple-500" /></div>
            <div>
              <h4 className="font-bold text-gray-900">Board Game Night</h4>
              <p className="text-xs text-gray-500 mt-0.5">Student Union Bar.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // --- COMPONENT: Focus Tab ---
  const FocusView = () => {
    if (selectedTask) {
      return (
        <div className="animate-in slide-in-from-right-8 duration-300">
          <button onClick={() => setSelectedTask(null)} className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" /> Back to assignments
          </button>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedTask.title}</h2>
            <p className="text-sm text-gray-500 mb-6">Let's break this down into manageable bites.</p>
            <div className="bg-indigo-50 rounded-2xl p-4 flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Timer className="w-6 h-6 text-indigo-500" />
                <span className="font-semibold text-indigo-900">Focus Session</span>
              </div>
              <button className="bg-indigo-500 text-white px-4 py-2 rounded-full font-bold flex items-center gap-2 active:scale-95 transition-transform">
                <Play className="w-4 h-4 fill-current" /> 25:00
              </button>
            </div>
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Today's Micro-Tasks</h3>

            {/* INTERACTIVE CHECKBOXES */}
            <div className="space-y-3">
              {selectedTask.steps.map((task, i) => {
                const isDone = completedSteps.includes(i);
                return (
                  <div
                    key={i}
                    onClick={() => {
                      if (isDone) {
                        setCompletedSteps(completedSteps.filter(step => step !== i));
                      } else {
                        const newCompleted = [...completedSteps, i];
                        setCompletedSteps(newCompleted);
                        // Trigger celebration if all steps are done!
                        if (newCompleted.length === selectedTask.steps.length) {
                          setShowCelebration(true);
                          setTimeout(() => setShowCelebration(false), 3000); // Hide after 3 seconds
                        }
                      }
                    }}
                    className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-300 cursor-pointer group ${isDone ? 'bg-emerald-50 shadow-inner' : 'hover:bg-gray-50'}`}
                  >
                    <div className={`transition-all duration-300 shrink-0 ${isDone ? 'scale-110' : 'scale-100 group-hover:scale-110'}`}>
                      <CheckCircle2 className={`w-6 h-6 transition-colors duration-300 ${isDone ? 'text-emerald-500 fill-emerald-100' : 'text-gray-300 group-hover:text-emerald-400'}`} />
                    </div>
                    <span className={`font-medium transition-all duration-300 ${isDone ? 'text-emerald-700 line-through opacity-70' : 'text-gray-700'}`}>
                      {task}
                    </span>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      );
    }

    // DEFAULT VIEW WITH DYNAMIC ASSIGNMENTS
    return (
      <div className="animate-in fade-in duration-500">
        <h2 className="text-xl font-bold text-gray-900 mb-6">What's hanging over you?</h2>
        <div className="space-y-4">

          <button onClick={() => {
            setSelectedTask({ title: 'History Essay Draft', steps: ['Find 3 academic sources', 'Write a messy bullet-point outline', 'Draft the introduction paragraph'] });
            setCompletedSteps([]);
          }} className="w-full bg-white rounded-3xl p-5 text-left shadow-sm border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all group active:scale-95">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-900 text-lg">History Essay Draft</h3>
              <span className="bg-rose-100 text-rose-600 text-xs font-bold px-2.5 py-1 rounded-full">Due in 2 days</span>
            </div>
            <p className="text-gray-500 text-sm mb-4">2,000 words on the Industrial Revolution.</p>
            <div className="text-indigo-500 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">Tap to break it down <ChevronLeft className="w-4 h-4 rotate-180" /></div>
          </button>

          <button onClick={() => {
            setSelectedTask({ title: 'Calculus Problem Set', steps: ['Review Chapter 4 formulas', 'Solve odd numbers', 'Solve even numbers', 'Check answers against rubric'] });
            setCompletedSteps([]);
          }} className="w-full bg-white rounded-3xl p-5 text-left shadow-sm border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all group active:scale-95">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-900 text-lg">Calculus Problem Set</h3>
              <span className="bg-rose-100 text-rose-600 text-xs font-bold px-2.5 py-1 rounded-full">Due Tomorrow</span>
            </div>
            <p className="text-gray-500 text-sm mb-4">Weekly submission for Math 101. 10 questions.</p>
            <div className="text-indigo-500 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">Tap to break it down <ChevronLeft className="w-4 h-4 rotate-180" /></div>
          </button>

          <button onClick={() => {
            setSelectedTask({ title: 'Biology Lab Report', steps: ['Format raw data tables', 'Write the methodology section', 'Draft the conclusion', 'Submit to peer-review portal'] });
            setCompletedSteps([]);
          }} className="w-full bg-white rounded-3xl p-5 text-left shadow-sm border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all group active:scale-95">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-900 text-lg">Biology Lab Report</h3>
              <span className="bg-amber-100 text-amber-600 text-xs font-bold px-2.5 py-1 rounded-full">Due Next Week</span>
            </div>
            <p className="text-gray-500 text-sm mb-4">Cell structure analysis and peer review.</p>
            <div className="text-indigo-500 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">Tap to break it down <ChevronLeft className="w-4 h-4 rotate-180" /></div>
          </button>

        </div>
      </div>
    );
  };

  // --- COMPONENT: Events & Forum Tab ---
  const EventsView = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      <div className="bg-white rounded-full p-2 pl-4 flex items-center justify-between shadow-sm border border-gray-100">
        <span className="text-sm text-gray-400">Share a local find or event...</span>
        <div className="flex gap-2">
          <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors"><ImageIcon className="w-5 h-5" /></button>
          <button className="bg-indigo-500 text-white p-2 rounded-full shadow-sm"><PlusCircle className="w-5 h-5" /></button>
        </div>
      </div>

      <section>
        <div className="bg-gradient-to-br from-orange-400 to-amber-500 rounded-3xl p-6 shadow-lg text-white mb-6">
          <div className="bg-white/20 w-fit p-2 rounded-xl mb-4 backdrop-blur-sm"><ChefHat className="w-6 h-6 text-white" /></div>
          <h2 className="text-2xl font-bold mb-1 tracking-tight">Budget Batch Cooking</h2>
          <p className="text-orange-50 mb-4 text-sm">Hosted by 2nd Year Mentors • Learn to prep 5 meals for £10!</p>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-3">Student Perks & Discounts</h3>
        <div className="space-y-3 mb-6">
          <div className="bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-100">
            <div className="text-3xl mr-4">🍗</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900">Nando's 20% Off</h4>
              <p className="text-xs text-gray-500">Show your student ID today only.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-100">
            <div className="text-3xl mr-4">☕</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900">Free Coffee @ Library</h4>
              <p className="text-xs text-gray-500">Sponsored by the Student Union.</p>
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-3">Societies</h3>
        <div className="bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-100">
          <div className="bg-purple-50 p-3 rounded-xl mr-4"><Gamepad2 className="w-5 h-5 text-purple-500" /></div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900">Board Game Soc Meetup</h4>
            <p className="text-xs text-gray-500">Tonight at 7 PM in the SU Bar.</p>
          </div>
        </div>
      </section>
    </div>
  );

  // --- COMPONENT: Chat & Groups Tab ---
  const ChatView = () => {
    if (selectedChat === 'bot') {
      const handleOptionClick = (userText, botReplyText) => {
        // 1. Instantly show user message
        const newMsg = { id: Date.now(), text: userText, sender: 'user' };
        setBotMessages([...botMessages, newMsg]);

        // 2. Simulate Bot Thinking and Replying
        setTimeout(() => {
          const botReply = { id: Date.now() + 1, text: botReplyText, sender: 'bot' };
          setBotMessages(prev => [...prev, botReply]);
        }, 1000); // 1 sec delay feels natural
      };

      return (
        <div className="flex flex-col h-full animate-in slide-in-from-right-8 duration-300">
          {/* Chat Header with Voice Call Button */}
          <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-full shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <button onClick={() => setSelectedChat(null)} className="p-2 text-gray-400 hover:text-gray-900 transition-colors bg-gray-50 rounded-full">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center shadow-sm">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 leading-tight">Uni Support Bot</h3>
                <span className="text-xs text-emerald-500 font-medium flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> Online</span>
              </div>
            </div>
            {/* Voice LLM Button */}
            <button className="bg-indigo-50 p-2.5 rounded-full text-indigo-500 mr-1 active:scale-95 transition-transform">
              <Phone className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4 pb-2">
            {botMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user'
                  ? 'bg-indigo-500 text-white rounded-br-sm shadow-md'
                  : 'bg-white border border-gray-100 text-gray-800 shadow-sm rounded-bl-sm'
                  }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Predetermined Options (Fixes lag, guides user) */}
          <div className="flex flex-col gap-2 mt-auto">
            <p className="text-xs text-gray-400 text-center font-medium mb-1">Choose a prompt to ask:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => handleOptionClick("I'm feeling totally overwhelmed.", "That is completely normal for first year. Take a deep breath. Would you like me to guide you through a 1-minute reset, or help you break down your biggest assignment?")}
                className="bg-white border border-indigo-100 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full shadow-sm active:scale-95 transition-all text-left"
              >
                "I'm feeling totally overwhelmed."
              </button>
              <button
                onClick={() => handleOptionClick("How do I fix my budget?", "Let's look at your numbers. It seems you spent a bit extra on social events this week. Try checking out the free 'Study & Sip' event on the Events tab tomorrow to save cash!")}
                className="bg-white border border-indigo-100 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full shadow-sm active:scale-95 transition-all text-left"
              >
                "How do I fix my budget?"
              </button>
              <button
                onClick={() => handleOptionClick("I missed a lecture today.", "Don't panic! Missing one lecture won't ruin your grade. I suggest messaging Sarah from your course to ask for notes, and setting a firm alarm for next week.")}
                className="bg-white border border-indigo-100 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full shadow-sm active:scale-95 transition-all text-left"
              >
                "I missed a lecture today."
              </button>
            </div>
          </div>
        </div>
      );
    }

    // Default Chat Menu (More Friends Added!)
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
        <div className="flex gap-2 mb-2">
          <div className="bg-white rounded-full p-3 flex items-center shadow-sm border border-gray-100 flex-1">
            <Search className="w-5 h-5 text-gray-400 ml-2" />
            <input type="text" placeholder="Search chats..." className="bg-transparent border-none outline-none flex-1 ml-3 text-sm text-gray-700" readOnly />
          </div>
          <button className="bg-indigo-500 text-white p-3 rounded-full shadow-sm flex items-center justify-center shrink-0 active:scale-95 transition-transform">
            <PlusCircle className="w-6 h-6" />
          </button>
        </div>

        <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100 space-y-1">
          {/* AI Bot */}
          <div onClick={() => setSelectedChat('bot')} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer bg-indigo-50/50 mb-2 border border-indigo-50 active:scale-95">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center shrink-0 shadow-sm"><Sparkles className="w-6 h-6 text-white" /></div>
            <div className="flex-1 border-b border-indigo-50 pb-3">
              <div className="flex justify-between items-center mb-1"><h4 className="font-bold text-indigo-900">Uni Support Bot 🤖</h4><span className="text-xs text-indigo-500 font-bold bg-indigo-100 px-2 py-0.5 rounded-full">24/7</span></div>
              <p className="text-sm text-indigo-700 truncate font-medium">Tap to ask for advice...</p>
            </div>
          </div>

          {/* Real Contacts */}
          {[
            { name: "Sarah (Course Mate)", icon: <User className="w-6 h-6 text-rose-500" />, bg: "bg-rose-100", time: "10:12 AM", msg: "Are we meeting at the library later?" },
            { name: "Block B Kitchen Group", icon: <Users className="w-6 h-6 text-indigo-500" />, bg: "bg-indigo-100", time: "12:45 PM", msg: "Tom: Did anyone leave their pasta out?" },
            { name: "Econ 101 Study Group", icon: <Users className="w-6 h-6 text-emerald-500" />, bg: "bg-emerald-100", time: "Yesterday", msg: "Maya: Thanks for the notes guys!" },
            { name: "Flat 4 Official", icon: <Home className="w-6 h-6 text-amber-500" />, bg: "bg-amber-100", time: "Tuesday", msg: "Chloe: Can someone let me in? Forgot keys." },
            { name: "Campus Mentors", icon: <Shield className="w-6 h-6 text-sky-500" />, bg: "bg-sky-100", time: "Monday", msg: "Reminder: Budget cooking class this week!" },
            { name: "Mum ❤️", icon: "👩‍👧", bg: "bg-pink-100", time: "Sunday", msg: "Call me when you have a minute! x" }
          ].map((chat, i) => (
            <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer">
              <div className={`w-12 h-12 ${chat.bg} rounded-full flex items-center justify-center shrink-0 text-xl`}>
                {chat.icon}
              </div>
              <div className="flex-1 border-b border-gray-50 pb-3">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-gray-900">{chat.name}</h4>
                  <span className={`text-xs font-bold ${i === 0 ? 'text-blue-500' : 'text-gray-400'}`}>{chat.time}</span>
                </div>
                <p className="text-sm text-gray-500 truncate">{chat.msg}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // --- COMPONENT: Learn Tab ---
  const LearnView = () => {
    // If an article is clicked, show the details!
    if (selectedArticle) {
      return (
        <div className="animate-in slide-in-from-right-8 duration-300 space-y-6 pb-6">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center text-gray-500 hover:text-gray-900 transition-colors bg-white px-4 py-2 rounded-full shadow-sm w-fit active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 mr-1" /> Back to Guides
          </button>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="bg-indigo-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              {selectedArticle.icon}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedArticle.title}</h2>
            <p className="text-sm text-gray-500 mb-6 pb-6 border-b border-gray-100">{selectedArticle.subtitle}</p>

            <div className="prose prose-sm text-gray-700 space-y-4">
              {selectedArticle.content}
            </div>
          </div>
        </div>
      );
    }

    // Default Learn Menu
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
        <div className="bg-white rounded-2xl p-3 flex items-center shadow-sm border border-gray-100">
          <Search className="w-5 h-5 text-gray-400 ml-2" />
          <input type="text" placeholder="What do you need help with?" className="bg-transparent border-none outline-none flex-1 ml-3 text-sm text-gray-700 placeholder:text-gray-400" readOnly />
        </div>

        <section>
          <div
            onClick={() => setSelectedArticle({
              title: "Laundry 101",
              subtitle: "How to not shrink your favorite jumper.",
              icon: <WashingMachine className="w-6 h-6 text-indigo-500" />,
              content: (
                <>
                  <p><strong>1. Separate your colors:</strong> Darks in one pile, whites in another. Don't mix them unless you want pink socks.</p>
                  <p><strong>2. Check the pockets:</strong> Tissues will explode and ruin everything. Check for loose change and pens!</p>
                  <p><strong>3. Temperature matters:</strong> Use 30°C for normal clothes (saves money and the planet). Use 40°C for towels and bedding.</p>
                </>
              )
            })}
            className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl p-6 shadow-lg text-white relative overflow-hidden group cursor-pointer active:scale-95 transition-transform"
          >
            <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl translate-x-8 -translate-y-8"></div>
            <div className="flex justify-between items-start mb-6">
              <div className="bg-white/20 w-fit p-2 rounded-xl backdrop-blur-sm"><Sparkles className="w-6 h-6 text-white" /></div>
              <span className="bg-black/20 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">1 Min Read</span>
            </div>
            <h2 className="text-2xl font-bold mb-2 tracking-tight">Laundry 101</h2>
            <p className="text-blue-50 text-sm leading-relaxed mb-1">How to use the Circuit laundry machines without shrinking your favourite jumper.</p>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Answers</h3>
          <div className="space-y-3">

            <button
              onClick={() => setSelectedArticle({
                title: "Decoding Washing Labels",
                subtitle: "What do the weird hieroglyphics mean?",
                icon: <Droplets className="w-6 h-6 text-indigo-500" />,
                content: (
                  <>
                    <p><strong>Bucket with water:</strong> Machine wash. The number inside is the max temperature (usually 30 or 40).</p>
                    <p><strong>Triangle:</strong> Bleaching. A crossed-out triangle means DO NOT BLEACH.</p>
                    <p><strong>Square with a circle:</strong> Tumble dry. One dot means low heat, two dots means high heat. Crossed out means air dry only!</p>
                  </>
                )
              })}
              className="w-full bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-100 active:scale-95 transition-transform"
            >
              <div className="bg-indigo-50 p-3 rounded-xl mr-4 shrink-0"><Droplets className="w-5 h-5 text-indigo-500" /></div>
              <div className="text-left flex-1">
                <h4 className="font-semibold text-gray-900">Decoding washing labels</h4>
                <p className="text-xs text-gray-500 mt-0.5">What do all those symbols mean?</p>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-300 rotate-180" />
            </button>

            <button
              onClick={() => setSelectedArticle({
                title: "Opening a Student ISA",
                subtitle: "Make your leftover loan work for you.",
                icon: <Tags className="w-6 h-6 text-emerald-500" />,
                content: (
                  <>
                    <p>An ISA is just a savings account where you don't pay tax on the interest you earn.</p>
                    <p>As a student, look for a <strong>Cash ISA</strong> with high-interest rates, or a <strong>Lifetime ISA (LISA)</strong> if you are saving to buy a house one day (the government adds a 25% bonus to what you save!).</p>
                  </>
                )
              })}
              className="w-full bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-100 active:scale-95 transition-transform"
            >
              <div className="bg-emerald-50 p-3 rounded-xl mr-4 shrink-0"><Tags className="w-5 h-5 text-emerald-500" /></div>
              <div className="text-left flex-1">
                <h4 className="font-semibold text-gray-900">Opening a Student ISA</h4>
                <p className="text-xs text-gray-500 mt-0.5">How to safely start saving/investing.</p>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-300 rotate-180" />
            </button>

          </div>
        </section>
      </div>
    );
  };

  // --- COMPONENT: Profile & Settings Tab ---
  const ProfileView = () => {
    // If we are in edit mode, show the form!
    if (isEditingProfile) {
      return (
        <div className="animate-in slide-in-from-right-8 duration-300 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setIsEditingProfile(false)} className="text-gray-500 flex items-center gap-1 font-medium active:scale-95 transition-transform">
              <ChevronLeft className="w-5 h-5" /> Cancel
            </button>
            <button onClick={() => setIsEditingProfile(false)} className="bg-indigo-500 text-white px-4 py-1.5 rounded-full font-bold flex items-center gap-1 shadow-sm active:scale-95 transition-transform">
              <Check className="w-4 h-4" /> Save
            </button>
          </div>

          <div className="flex flex-col items-center bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="relative">
              <img src={userData.profilePic} alt="Maya" className="w-24 h-24 rounded-full object-cover mb-2 shadow-inner ring-4 ring-indigo-50" />
              {/* Functional Image Uploader */}
              <label className="absolute bottom-2 right-0 bg-gray-900 text-white p-2 rounded-full shadow-md active:scale-95 transition-transform cursor-pointer">
                <Camera className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const imageUrl = URL.createObjectURL(file);
                      setUserData({ ...userData, profilePic: imageUrl });
                    }
                  }}
                />
              </label>
            </div>
            <p className="text-xs text-gray-400 font-medium">Tap icon to upload picture</p>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden p-2">
            <div className="p-3 border-b border-gray-50">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Full Name</label>
              <input type="text" value={userData.name} onChange={(e) => setUserData({ ...userData, name: e.target.value })} className="w-full text-gray-900 font-medium outline-none bg-transparent" />
            </div>
            <div className="p-3 border-b border-gray-50">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">University Email</label>
              <input type="email" value={userData.email} onChange={(e) => setUserData({ ...userData, email: e.target.value })} className="w-full text-gray-900 font-medium outline-none bg-transparent" />
            </div>
            <div className="p-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Phone Number</label>
              <input type="tel" value={userData.phone} onChange={(e) => setUserData({ ...userData, phone: e.target.value })} className="w-full text-gray-900 font-medium outline-none bg-transparent" />
            </div>
          </div>
        </div>
      );
    }

    // Default Settings View
    return (
      <div className="animate-in fade-in duration-300 space-y-6">
        <div className="flex flex-col items-center bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative">
          <button onClick={() => setIsEditingProfile(true)} className="absolute top-4 right-4 text-indigo-500 text-sm font-bold bg-indigo-50 px-3 py-1 rounded-full active:scale-95 transition-transform">Edit</button>
          <img src={userData.profilePic} alt="Maya" className="w-24 h-24 rounded-full object-cover mb-4 shadow-inner ring-4 ring-indigo-50" />
          <h2 className="text-2xl font-bold text-gray-900">{userData.name}</h2>
          <p className="text-gray-500 text-sm">1st Year • BSc Economics</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="w-full flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-50 transition-colors cursor-pointer" onClick={() => setIsDarkMode(!isDarkMode)}>
            <div className="flex items-center gap-3"><Moon className="w-5 h-5 text-gray-400" /><span className="font-medium text-gray-700">Dark Mode</span></div>
            <div className={`w-12 h-6 rounded-full relative shadow-inner transition-colors duration-300 ${isDarkMode ? 'bg-emerald-500' : 'bg-gray-200'}`}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${isDarkMode ? 'translate-x-7' : 'translate-x-1'}`}></div>
            </div>
          </div>

          {/* Clickable Account Settings! */}
          <button onClick={() => setIsEditingProfile(true)} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-50 transition-colors active:bg-gray-100">
            <div className="flex items-center gap-3"><Settings className="w-5 h-5 text-gray-400" /><span className="font-medium text-gray-700">Account Settings</span></div>
            <ChevronLeft className="w-5 h-5 text-gray-300 rotate-180" />
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-50 transition-colors">
            <div className="flex items-center gap-3"><Bell className="w-5 h-5 text-gray-400" /><span className="font-medium text-gray-700">Notifications</span></div>
            <ChevronLeft className="w-5 h-5 text-gray-300 rotate-180" />
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3"><Shield className="w-5 h-5 text-gray-400" /><span className="font-medium text-gray-700">Privacy & Safety</span></div>
            <ChevronLeft className="w-5 h-5 text-gray-300 rotate-180" />
          </button>
        </div>
      </div>
    );
  };

  // Helper to determine Header title
  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'home': return `Good morning, ${userData.name.split(' ')[0]} 👋`;
      case 'schedule': return 'Your Day 📅';
      case 'focus': return 'Deep Work 🧠';
      case 'events': return 'Campus Feed 🌍';
      case 'chat': return 'Messages 💬';
      case 'learn': return 'Life Skills 📚';
      case 'profile': return 'Profile ⚙️';
      default: return '';
    }
  };

  return (
    <div className="h-[100dvh] w-full flex justify-center bg-gray-100 font-sans overflow-hidden">
      <div className="w-full max-w-md bg-[#f8f9fa] h-full relative shadow-2xl flex flex-col overflow-hidden">

        {/* Dynamic Header with Top-Right Profile Avatar */}
        <header className="pt-14 pb-4 px-6 bg-[#f8f9fa] z-10 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight transition-all">
            {getHeaderTitle()}
          </h1>
          {/* Tapping the profile picture opens the Profile Tab */}
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-10 h-10 rounded-full overflow-hidden transition-transform active:scale-95 ${activeTab === 'profile' ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-[#f8f9fa]' : ''} shadow-sm`}
          >
            <img src={userData.profilePic} alt="Profile" className="w-full h-full object-cover" />
          </button>
        </header>

        {/* Celebration Toast (Pops up dynamically) */}
        {showCelebration && (
          <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 z-50 animate-in slide-in-from-top-4 fade-in duration-300">
            <span className="text-xl">🎉</span>
            <span className="font-bold text-sm tracking-wide">All tasks complete! You're crushing it!</span>
          </div>
        )}

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto px-6 pb-28 pt-4">
          {isFinanceOpen ? (
            <FinanceView />
          ) : isAttendanceOpen ? (
            <AttendanceView />
          ) : isMindfulnessOpen ? (
            <MindfulnessView /> // NEW: Mindfulness Page takeover
          ) : (
            <>
              {activeTab === 'home' && <HomeView />}
              {activeTab === 'schedule' && <ScheduleView />}
              {activeTab === 'focus' && <FocusView />}
              {activeTab === 'events' && <EventsView />}
              {activeTab === 'chat' && <ChatView />}
              {activeTab === 'learn' && <LearnView />}
              {activeTab === 'profile' && <ProfileView />}
            </>
          )}
        </main>

        {/* Bottom Navigation (6 Compact Icons) */}
        <nav className="absolute bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-gray-200 px-4 pb-8 pt-4 z-20">
          <div className="flex justify-between items-center">
            {[
              { id: 'home', icon: Home, label: 'Home' },
              { id: 'schedule', icon: CalendarDays, label: 'Schedule' },
              { id: 'focus', icon: Target, label: 'Focus' },
              { id: 'events', icon: Compass, label: 'Events' },
              { id: 'chat', icon: MessageCircle, label: 'Chat' },
              { id: 'learn', icon: BookOpen, label: 'Learn' },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-[#1a1c23] text-white px-3 py-2.5 rounded-full' : 'p-2 text-gray-400 hover:text-gray-900'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  {/* Only show the text label if the tab is active, saves tons of space! */}
                  {isActive && <span className="text-xs font-semibold ml-1.5 animate-in fade-in">{tab.label}</span>}
                </button>
              );
            })}
          </div>
        </nav>

      </div>
    </div>
  );
}