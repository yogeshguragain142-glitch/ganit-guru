<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Ganit Guru — Offline Class 0 to 10 Maths</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; -webkit-tap-highlight-color: transparent; user-select: none; }
    body { background: #f4f7f9; color: #1e293b; display: flex; justify-content: center; min-height: 100vh; }
    #app { width: 100%; max-width: 448px; background: #fff; min-height: 100vh; box-shadow: 0 10px 25px rgba(0,0,0,0.08); display: flex; flex-direction: column; position: relative; overflow-x: hidden; }
    .hidden { display: none !important; }
    .flex-1 { flex: 1; }
    .flex-col { display: flex; flex-direction: column; }
    .flex-between { display: flex; align-items: center; justify-content: space-between; }
    .flex-center { display: flex; align-items: center; justify-content: center; }
    .p-4 { padding: 16px; } .p-5 { padding: 20px; } .p-6 { padding: 24px; } .pb-24 { padding-bottom: 96px; }
    .mb-1 { margin-bottom: 4px; } .mb-2 { margin-bottom: 8px; } .mb-3 { margin-bottom: 12px; } .mb-4 { margin-bottom: 16px; } .mb-5 { margin-bottom: 20px; } .mt-2 { margin-top: 8px; } .mt-3 { margin-top: 12px; } .mt-4 { margin-top: 16px; }
    .w-full { width: 100%; }
    .text-xs { font-size: 12px; } .text-sm { font-size: 14px; } .text-base { font-size: 16px; } .text-lg { font-size: 18px; } .text-xl { font-size: 20px; } .text-2xl { font-size: 24px; } .text-3xl { font-size: 30px; } .text-4xl { font-size: 36px; }
    .font-bold { font-weight: 700; } .font-extrabold { font-weight: 800; } .font-black { font-weight: 900; }
    .text-center { text-align: center; } .text-left { text-align: left; }
    .text-slate-400 { color: #94a3b8; } .text-slate-500 { color: #64748b; } .text-slate-600 { color: #475569; } .text-slate-700 { color: #334155; } .text-slate-800 { color: #1e293b; }
    .text-sky-500 { color: #0ea5e9; } .text-sky-600 { color: #0284c7; } .text-indigo-600 { color: #4f46e5; } .text-emerald-600 { color: #059669; } .text-amber-800 { color: #92400e; } .text-purple-700 { color: #7e22ce; }
    .bg-sky-50 { background: #f0f9ff; } .bg-slate-50 { background: #f8fafc; } .bg-slate-100 { background: #f1f5f9; } .bg-amber-50 { background: #fffbeb; } .bg-amber-100 { background: #fef3c7; } .bg-purple-100 { background: #f3e8ff; } .bg-emerald-100 { background: #d1fae5; } .bg-rose-100 { background: #ffe4e6; }
    .rounded-xl { border-radius: 12px; } .rounded-2xl { border-radius: 16px; } .rounded-3xl { border-radius: 24px; } .rounded-full { border-radius: 9999px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .space-y-2 > * + * { margin-top: 8px; } .space-y-3 > * + * { margin-top: 12px; } .space-y-5 > * + * { margin-top: 20px; }
    .progress-bar { width: 100%; background: #e2e8f0; height: 10px; border-radius: 9999px; overflow: hidden; }
    .progress-fill { background: #58cc02; height: 100%; transition: width 0.3s ease; }
    input { width: 100%; padding: 14px; border-radius: 16px; border: 2px solid #e2e8f0; font-weight: 700; font-size: 14px; color: #334155; outline: none; }
    input:focus { border-color: #38bdf8; }
    button { border: none; cursor: pointer; font-family: inherit; }
    .duo-btn { transition: transform 0.1s ease; box-shadow: 0 4px 0 rgba(0,0,0,0.18); }
    .duo-btn:active { transform: translateY(4px); box-shadow: 0 0 0 rgba(0,0,0,0.18); }
    .duo-green { background: #58cc02; box-shadow: 0 4px 0 #46a302; color: #fff; }
    .duo-blue { background: #1cb0f6; box-shadow: 0 4px 0 #1899d6; color: #fff; }
    .duo-orange { background: #ff9600; box-shadow: 0 4px 0 #cc7800; color: #fff; }
    .duo-white { background: #fff; border: 2px solid #e5e5e5; box-shadow: 0 4px 0 #e5e5e5; color: #4b4b4b; }
    .duo-selected { background: #ddf4ff; border: 2px solid #1cb0f6; box-shadow: 0 4px 0 #1cb0f6; color: #1899d6; }
    .duo-wrong { background: #ffe4e6; border: 2px solid #fb7185; box-shadow: 0 4px 0 #fb7185; color: #be123c; }
    .duo-locked { background: #e2e8f0; color: #94a3b8; box-shadow: none; }
    .banner-grad { background: linear-gradient(135deg, #0ea5e9, #4f46e5); color: #fff; border-radius: 24px; padding: 16px; box-shadow: 0 6px 15px rgba(79,70,229,0.2); }
    .hard-grad { background: linear-gradient(90deg, #f59e0b, #f97316); color: #fff; padding: 12px; border-radius: 16px; display: flex; align-items: center; gap: 10px; }
    .modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 50; display: flex; align-items: flex-end; justify-content: center; }
    .modal-sheet { background: #fff; width: 100%; max-width: 448px; border-radius: 24px 24px 0 0; padding: 24px; }
    .bottom-nav { position: fixed; bottom: 0; width: 100%; max-width: 448px; background: #fff; border-top: 2px solid #f1f5f9; padding: 10px 24px; display: flex; justify-content: space-around; z-index: 20; }
    .status-pill { font-size: 11px; font-weight: 800; padding: 3px 10px; border-radius: 999px; }
  </style>
</head>
<body>
<div id="app">

  <!-- 1. ONBOARDING -->
  <div id="screen-onboarding" class="flex-1 flex-col p-6" style="justify-content:space-between;">
    <div>
      <div class="flex-between mb-3">
        <span class="status-pill bg-sky-50 text-sky-500">OFFLINE READY • CLASS 0–10</span>
        <span id="ob-step-indicator" class="text-xs font-extrabold text-slate-400">Step 1 of 4</span>
      </div>
      <div class="progress-bar mb-5"><div id="ob-progress" class="progress-fill" style="width:25%"></div></div>

      <div id="ob-step-1">
        <div class="text-4xl mb-2">🦉</div>
        <h1 class="text-2xl font-black mb-1">Namaste! Ganit Guru</h1>
        <p class="text-slate-500 text-sm font-bold mb-4">Apna naam aur Class (0 se 10) chuniye:</p>
        <div class="text-xs font-extrabold text-slate-500 mb-1">TUMHARA NAAM</div>
        <input id="inp-name" type="text" placeholder="Jaise: Aarav, Priya..." class="mb-4" />
        <div class="text-xs font-extrabold text-slate-500 mb-2">CLASS CHUNIYE (0 – 10)</div>
        <div id="class-grid" class="grid-3"></div>
      </div>

      <div id="ob-step-2" class="hidden">
        <div class="text-4xl mb-2">🗣️</div>
        <h2 class="text-2xl font-black mb-1">Kis bhasha mein padhna hai?</h2>
        <p class="text-slate-500 text-sm font-bold mb-4">Har bhasha mein aasaan samajh:</p>
        <div class="grid-2 mb-3">
          <button onclick="selectOption('lang','Hinglish',this)" class="duo-btn duo-white p-4 rounded-2xl font-extrabold text-left">🇮🇳 Hinglish</button>
          <button onclick="selectOption('lang','Hindi',this)" class="duo-btn duo-white p-4 rounded-2xl font-extrabold text-left">अ हिंदी</button>
          <button onclick="selectOption('lang','English',this)" class="duo-btn duo-white p-4 rounded-2xl font-extrabold text-left">🔤 English</button>
          <button onclick="selectOption('lang','Assamese',this)" class="duo-btn duo-white p-4 rounded-2xl font-extrabold text-left">অ অসমীয়া</button>
          <button onclick="selectOption('lang','Nepali',this)" class="duo-btn duo-white p-4 rounded-2xl font-extrabold text-left">🇳🇵 नेपाली</button>
          <button onclick="selectOption('lang','Bengali',this)" class="duo-btn duo-white p-4 rounded-2xl font-extrabold text-left">ব বাংলা</button>
        </div>
        <input id="inp-custom-lang" type="text" placeholder="Ya apni bhasha likhein..." />
      </div>

      <div id="ob-step-3" class="hidden">
        <div class="text-4xl mb-2">🎯</div>
        <h2 class="text-2xl font-black mb-1">Maths abhi kaisa lagta hai?</h2>
        <p class="text-slate-500 text-sm font-bold mb-4">Level set karte hain:</p>
        <div class="space-y-3">
          <button onclick="selectOption('comfort','Beginner',this)" class="duo-btn duo-white w-full p-4 rounded-2xl font-extrabold text-left">🌱 Darr lagta hai / Bilkul zero se</button>
          <button onclick="selectOption('comfort','Medium',this)" class="duo-btn duo-white w-full p-4 rounded-2xl font-extrabold text-left">🚀 Thoda-bahut aata hai</button>
          <button onclick="selectOption('comfort','Pro',this)" class="duo-btn duo-white w-full p-4 rounded-2xl font-extrabold text-left">⚡ Achha aata hai (Jump Test ready)</button>
        </div>
      </div>

      <div id="ob-step-4" class="hidden">
        <div class="text-4xl mb-2">🗺️</div>
        <h2 class="text-2xl font-black mb-1">Kaise shuru karna hai?</h2>
        <p class="text-slate-500 text-sm font-bold mb-4">Sab offline chalega:</p>
        <div class="space-y-3">
          <button onclick="selectOption('track','ClassSyllabus',this)" class="duo-btn duo-white w-full p-4 rounded-2xl font-extrabold text-left">🏫 Meri Class ka Syllabus</button>
          <button onclick="selectOption('track','Foundation',this)" class="duo-btn duo-white w-full p-4 rounded-2xl font-extrabold text-left">🧱 Zero Foundation (Class 0–5)</button>
          <button onclick="selectOption('track','Olympiad',this)" class="duo-btn duo-white w-full p-4 rounded-2xl font-extrabold text-left">🏆 Mental Maths & Logic</button>
        </div>
      </div>
    </div>
    <button id="ob-next-btn" onclick="nextOnboardingStep()" class="duo-btn duo-green w-full p-4 rounded-2xl font-black text-base mt-4">Aage Badhein →</button>
  </div>

  <!-- 2. HOME DASHBOARD -->
  <div id="screen-home" class="hidden flex-1 flex-col pb-24">
    <div class="p-4 flex-between" style="border-bottom:2px solid #f1f5f9; position:sticky; top:0; background:#fff; z-index:10;">
      <button onclick="openClassSwitcher()" class="bg-slate-100 p-2 rounded-xl font-extrabold text-xs text-slate-700">
        <span id="badge-class">Class 5</span> ▼
      </button>
      <div class="flex-between" style="gap:10px; font-weight:800; font-size:13px;">
        <span id="net-badge" class="status-pill bg-emerald-100 text-emerald-600">📴 Offline Ready</span>
        <span style="color:#f59e0b;">⭐ <span id="stat-xp">0</span></span>
        <span style="color:#f43f5e;">❤️ <span id="stat-hearts">5</span></span>
      </div>
    </div>

    <div class="p-4">
      <div class="banner-grad mb-5">
        <div class="flex-between" style="align-items:flex-start;">
          <div>
            <div class="text-xs font-bold" style="opacity:0.9;">Namaste, <span id="display-name">Student</span>! (<span id="display-lang">Hinglish</span>)</div>
            <div id="class-banner-title" class="text-lg font-black mt-2">Class 5 — Fractions</div>
          </div>
          <span class="text-3xl">🦉</span>
        </div>
        <div class="flex-between mt-3" style="padding-top:12px; border-top:1px solid rgba(255,255,255,0.25);">
          <span class="text-xs font-bold">Pehle se aata hai?</span>
          <button onclick="startJumpTest()" style="background:#fff; color:#4f46e5; padding:6px 12px; border-radius:12px; font-weight:900; font-size:12px;">⚡ Jump Test</button>
        </div>
      </div>

      <div id="levels-container" class="flex-col space-y-5" style="align-items:center;"></div>
    </div>
  </div>

  <!-- 3. LESSON SCREEN -->
  <div id="screen-lesson" class="hidden flex-1 flex-col p-5" style="justify-content:space-between;">
    <div>
      <div class="flex-between mb-4" style="gap:10px;">
        <button onclick="exitToHome()" class="text-slate-400 font-black text-xl">✕</button>
        <div class="progress-bar flex-1"><div id="lesson-progress" class="progress-fill" style="width:33%"></div></div>
        <button onclick="toggleGuideModal(true)" class="bg-amber-100 text-amber-800 p-2 rounded-xl font-extrabold text-xs">💡 Samajh Nahi Aaya?</button>
      </div>
      <span id="lesson-tag" class="status-pill bg-sky-50 text-sky-500">Step 1</span>
      <h2 id="lesson-title" class="text-xl font-black mt-2 mb-2"></h2>
      <div id="lesson-visual" class="bg-slate-50 p-4 rounded-2xl text-center mb-3" style="border:2px solid #e2e8f0;"></div>
      <p id="lesson-explain" class="text-slate-600 font-bold text-sm mb-3" style="line-height:1.5;"></p>
      <div id="lesson-options" class="space-y-2"></div>
    </div>
    <div>
      <div id="lesson-feedback" class="hidden p-4 rounded-2xl mb-3 font-extrabold text-sm"></div>
      <button id="lesson-next-btn" onclick="nextLessonStep()" class="duo-btn duo-green w-full p-4 rounded-2xl font-black text-base">Agla Step →</button>
    </div>
  </div>

  <!-- 4. 7-QUESTION EXAM SCREEN -->
  <div id="screen-exam" class="hidden flex-1 flex-col p-5" style="justify-content:space-between;">
    <div>
      <div class="flex-between mb-3">
        <button onclick="exitToHome()" class="text-slate-400 font-black text-lg">✕</button>
        <span id="exam-badge" class="status-pill bg-purple-100 text-purple-700">📝 Exam • Q 1/7</span>
        <button onclick="toggleGuideModal(true)" class="bg-amber-100 text-amber-800 p-2 rounded-xl font-extrabold text-xs">💡 Hint</button>
      </div>
      <div class="progress-bar mb-4"><div id="exam-progress" class="progress-fill" style="width:14%; background:#a855f7;"></div></div>
      <div id="exam-hard-banner" class="hidden hard-grad mb-3 font-black text-xs">
        <span class="text-2xl">👑</span>
        <div>FINAL CHALLENGE QUESTION (Q 7/7) — Thoda dimaag lagao!</div>
      </div>
      <h3 id="exam-question" class="text-lg font-black mb-4"></h3>
      <div id="exam-options" class="space-y-2"></div>
    </div>
    <div>
      <div id="exam-feedback" class="hidden p-4 rounded-2xl font-bold text-xs mb-2"></div>
      <button id="exam-action-btn" onclick="handleExamAction()" class="duo-btn duo-blue w-full p-4 rounded-2xl font-black text-base">Answer Check Karo</button>
    </div>
  </div>

  <!-- 5. AI TEACHER SECTION (ONLINE ONLY + LOCKED FOR LAUNCH) -->
  <div id="screen-ai-locked" class="hidden flex-1 flex-col flex-center p-6 text-center pb-24">
    <div style="width:90px; height:90px; background:#eef2ff; border-radius:9999px; display:flex; align-items:center; justify-content:center; font-size:44px; margin-bottom:16px; position:relative;">
      🤖
      <span style="position:absolute; bottom:-4px; background:#fbbf24; color:#0f172a; font-size:11px; font-weight:900; padding:2px 10px; border-radius:999px;">🌐 ONLINE AI</span>
    </div>
    <h2 class="text-2xl font-black mb-2">Personal AI Maths Guru</h2>
    <p id="ai-net-status" class="text-xs font-extrabold text-indigo-600 mb-3"></p>
    <p class="text-slate-500 font-bold text-sm mb-5" style="line-height:1.5;">
      Baaki poora app <strong>100% Offline</strong> chalta hai! Yeh <strong>AI Teacher</strong> section internet (Online) par chalega aur Public Launch ke baad unlock hoga.
    </p>
    <div class="bg-slate-50 p-4 rounded-2xl w-full text-left space-y-2 mb-5" style="border:2px solid #e2e8f0;">
      <div class="text-xs font-black text-indigo-600">UNLOCK HONE PAR MILEGA:</div>
      <div class="text-xs font-bold text-slate-600">✅ Class 0 se 10 tak kisi bhi sawal ka live hal</div>
      <div class="text-xs font-bold text-slate-600">✅ Apni bhasha mein step-by-step doubt solving</div>
    </div>
    <button onclick="switchTab('home')" class="duo-btn duo-green w-full p-4 rounded-2xl font-black text-sm">Offline Padhai Karein →</button>
  </div>

  <!-- GUIDE MODAL -->
  <div id="guide-modal" class="hidden modal-bg">
    <div class="modal-sheet">
      <div class="flex-between mb-3">
        <span class="status-pill bg-amber-100 text-amber-800">🦉 Ganit Guru Guide</span>
        <button onclick="toggleGuideModal(false)" class="text-slate-400 font-black text-xl">✕</button>
      </div>
      <h3 class="text-lg font-black mb-2">Step-by-Step Samajh:</h3>
      <div id="guide-content" class="bg-amber-50 p-4 rounded-2xl text-sm font-bold text-slate-700 mb-4" style="white-space:pre-line; border:2px solid #fde68a;"></div>
      <button onclick="toggleGuideModal(false)" class="duo-btn duo-orange w-full p-4 rounded-2xl font-black text-sm">Ab Samajh Aa Gaya! 👍</button>
    </div>
  </div>

  <!-- CLASS SWITCHER MODAL -->
  <div id="class-modal" class="hidden modal-bg">
    <div class="modal-sheet">
      <div class="flex-between mb-3">
        <span class="font-black text-base">Class Badlein (0 – 10)</span>
        <button onclick="closeClassSwitcher()" class="text-slate-400 font-black text-xl">✕</button>
      </div>
      <div id="modal-class-grid" class="grid-3 mb-2"></div>
    </div>
  </div>

  <!-- BOTTOM NAV -->
  <div id="bottom-nav" class="hidden bottom-nav">
    <button onclick="switchTab('home')" id="nav-home" class="flex-col flex-center text-sky-500 font-black text-xs" style="background:none;">
      <span class="text-2xl">🏠</span><span>Offline Padhai</span>
    </button>
    <button onclick="startJumpTest()" class="flex-col flex-center text-slate-400 font-extrabold text-xs" style="background:none;">
      <span class="text-2xl">⚡</span><span>Jump Test</span>
    </button>
    <button onclick="switchTab('ai')" id="nav-ai" class="flex-col flex-center text-slate-400 font-extrabold text-xs" style="background:none;">
      <span class="text-2xl">🤖</span><span>AI Guru 🌐</span>
    </button>
  </div>

</div>

<script>
  // REGISTER OFFLINE SERVICE WORKER
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // LOAD SAVED OFFLINE PROGRESS
  const defaultState = {
    onboarded: false, name: 'Student', studentClass: 'Class 5', lang: 'Hinglish',
    comfort: 'Beginner', track: 'ClassSyllabus', xp: 0, hearts: 5,
    unlockedByClass: { 'Class 0':1,'Class 1':1,'Class 2':1,'Class 3':1,'Class 4':1,'Class 5':1,'Class 6':1,'Class 7':1,'Class 8':1,'Class 9':1,'Class 10':1 }
  };
  let state = JSON.parse(localStorage.getItem('ganit_guru_save')) || defaultState;
  function saveProgress() { localStorage.setItem('ganit_guru_save', JSON.stringify(state)); }

  let obStep = 1, lessonIdx = 0, lessonStep = 0, examIdx = 0, examScore = 0, selectedExamOption = null, examAnswered = false, isJumpMode = false;

  const classCurriculum = {
    'Class 0': {
      banner: 'Class 0 (Nursery/KG) — Ginti & Shapes',
      levels: [
        {
          id: 1, title: '1 se 10 Ginti (Counting)', icon: '🍎',
          steps: [
            { title: 'Seb (Apples) Gino', visual: '<div class="text-3xl">🍎 🍎 🍎</div><div class="text-xs font-bold text-slate-500 mt-2">Ungli rakh kar 1, 2, 3 gino</div>', explain: 'Yahan 3 laal seb hain. Ek-ek karke ginne ko Counting kehte hain.', guide: 'Step 1: Pehla seb = 1\nStep 2: Doosra seb = 2\nStep 3: Teesra seb = 3. Total = 3!', question: 'Yahan kitne taare hain? ⭐ ⭐ ⭐ ⭐', options: ['2', '4', '5'], answer: 1 },
            { title: 'Kaun Zyada Hai?', visual: '<div class="text-2xl">🐶🐶🐶🐶🐶 vs 🐱🐱</div>', explain: '5 kutte 2 billiyon se zyada hain (5 > 2).', guide: 'Jis taraf zyada photo hain wahi bada number hai.', question: 'Sabse bada number kaunsa hai?', options: ['3', '8', '5'], answer: 1 }
          ],
          exam: [
            { q: '🖐️ Ek haath mein kitni ungliyan hoti hain?', opts: ['4', '5', '6'], ans: 1, hint: 'Gino: 1, 2, 3, 4, 5.' },
            { q: '🎈 🎈 + 🎈 = Kitne gubbare hue?', opts: ['2', '3', '4'], ans: 1, hint: '2 + 1 = 3.' },
            { q: '7 ke turant baad kaunsa number aata hai?', opts: ['6', '8', '9'], ans: 1, hint: '5, 6, 7, 8.' },
            { q: 'Gol (Circle) jaisa kya dikhta hai?', opts: ['Ball ⚽', 'Kitab 📘', 'Samosa 🔺'], ans: 0, hint: 'Ball gol hoti hai.' },
            { q: '4 mein se 1 toffee kha li, kitni bachi?', opts: ['2', '3', '4'], ans: 1, hint: '4 - 1 = 3.' },
            { q: 'Sabse chhota number kaunsa hai?', opts: ['9', '2', '6'], ans: 1, hint: 'Ginti mein 2 sabse pehle aata hai.' },
            { q: '👑 CHALLENGE: 2 haath aur 1 pair ki ungliyan milakar kitni hongi? (5 + 5 + 5)', opts: ['10', '15', '20']
