// ===== STUDENT PROGRESS DASHBOARD SCRIPT =====

const ROADMAP_DATA = [
  { day: 1, title: 'Python Programming Foundations', phase: 'I', col: '#6366f1', status: 'complete', quizScore: '90%' },
  { day: 2, title: 'Python for Data — NumPy & Pandas', phase: 'I', col: '#6366f1', status: 'complete', quizScore: '80%' },
  { day: 3, title: 'Statistics & Exploratory Data Analysis', phase: 'I', col: '#6366f1', status: 'current', quizScore: 'Pending' },
  { day: 4, title: 'Data Visualisation & Power BI', phase: 'I', col: '#6366f1', status: 'upcoming', quizScore: '—' },
  { day: 5, title: 'SQL for Data', phase: 'I', col: '#6366f1', status: 'upcoming', quizScore: '—' },
  { day: 6, title: 'Machine Learning I', phase: 'II', col: '#06b6d4', status: 'upcoming', quizScore: '—' },
  { day: 7, title: 'Machine Learning II', phase: 'II', col: '#06b6d4', status: 'upcoming', quizScore: '—' },
  { day: 8, title: 'Deep Learning & NLP Essentials', phase: 'II', col: '#06b6d4', status: 'upcoming', quizScore: '—' },
  { day: 9, title: 'Generative AI & LLMs I', phase: 'III', col: '#8b5cf6', status: 'upcoming', quizScore: '—' },
  { day: 10, title: 'Generative AI & LLMs II (RAG)', phase: 'III', col: '#8b5cf6', status: 'upcoming', quizScore: '—' },
  { day: 11, title: 'Capstone Project — Build', phase: 'IV', col: '#10b981', status: 'upcoming', quizScore: '—' },
  { day: 12, title: 'Capstone Presentation & Interview Prep', phase: 'IV', col: '#10b981', status: 'upcoming', quizScore: '—' },
];

const SKILLS_PROGRESS = [
  { name: 'Python Basics', level: 90, color: '#6366f1' },
  { name: 'NumPy & Pandas', level: 85, color: '#6366f1' },
  { name: 'Statistics & EDA', level: 60, color: '#6366f1' },
  { name: 'SQL Queries', level: 40, color: '#06b6d4' },
  { name: 'Machine Learning', level: 25, color: '#06b6d4' },
  { name: 'GenAI & RAG', level: 15, color: '#8b5cf6' },
  { name: 'Portfolio / GitHub', level: 50, color: '#10b981' },
];

const PO_BADGES = [
  { id: 'PO1', name: 'Python Foundations', unlocked: true, icon: 'fa-code' },
  { id: 'PO2', name: 'NumPy / Pandas', unlocked: true, icon: 'fa-table' },
  { id: 'PO3', name: 'Statistics & EDA', unlocked: false, icon: 'fa-chart-bar' },
  { id: 'PO4', name: 'Power BI Dashboards', unlocked: false, icon: 'fa-chart-pie' },
  { id: 'PO5', name: 'SQL Master', unlocked: false, icon: 'fa-database' },
  { id: 'PO6', name: 'ML Engineer', unlocked: false, icon: 'fa-robot' },
  { id: 'PO7', name: 'NLP & Deep Learning', unlocked: false, icon: 'fa-brain' },
  { id: 'PO8', name: 'GenAI Specialist', unlocked: false, icon: 'fa-sparkles' },
  { id: 'PO9', name: 'RAG Architect', unlocked: false, icon: 'fa-network-wired' },
  { id: 'PO10', name: 'Capstone Builder', unlocked: false, icon: 'fa-cubes' },
  { id: 'PO11', name: 'Portfolio Ready', unlocked: false, icon: 'fa-id-card' },
  { id: 'PO12', name: 'Interview Ready', unlocked: false, icon: 'fa-briefcase' },
];

function renderRoadmap() {
  const container = document.getElementById('roadmapList');
  if (!container) return;
  container.innerHTML = ROADMAP_DATA.map(d => {
    let statusClass = 'st-upcoming', statusText = 'Upcoming', icon = 'fa-lock';
    if (d.status === 'complete') {
      statusClass = 'st-complete'; statusText = 'Completed'; icon = 'fa-check';
    } else if (d.status === 'current') {
      statusClass = 'st-current'; statusText = 'In Progress'; icon = 'fa-play';
    }
    return `
      <a href="day${d.day}.html" class="rm-item">
        <div class="rm-left">
          <div class="rm-day-badge" style="background:${d.col}">${d.day}</div>
          <div>
            <div class="rm-topic">${d.title}</div>
            <div class="rm-meta">Phase ${d.phase} &bull; Quiz: ${d.quizScore}</div>
          </div>
        </div>
        <span class="rm-status ${statusClass}"><i class="fas ${icon}"></i> ${statusText}</span>
      </a>
    `;
  }).join('');
}

function renderSkills() {
  const container = document.getElementById('skillBarsList');
  if (!container) return;
  container.innerHTML = SKILLS_PROGRESS.map(s => `
    <div class="sb-item-wrap">
      <div class="sb-header">
        <span>${s.name}</span>
        <span style="color:${s.color}">${s.level}%</span>
      </div>
      <div class="sb-track">
        <div class="sb-fill" style="width: ${s.level}%; background: ${s.color};"></div>
      </div>
    </div>
  `).join('');
}

function renderBadges() {
  const container = document.getElementById('poBadgesGrid');
  if (!container) return;
  container.innerHTML = PO_BADGES.map(b => `
    <div class="po-badge-card ${b.unlocked ? 'unlocked' : 'locked'}">
      <div class="po-icon"><i class="fas ${b.icon}"></i></div>
      <div class="po-name">${b.id}</div>
      <div class="po-desc">${b.name}</div>
    </div>
  `).join('');
}

function personalizeHeader() {
  try {
    const raw = localStorage.getItem('sharda_lms_auth');
    if (!raw) return;
    const user = JSON.parse(raw);
    const h1 = document.querySelector('.prog-hero-info h1');
    const p = document.querySelector('.prog-hero-info p');
    if (h1 && user.name) {
      h1.innerHTML = `${user.name}&rsquo;s <span>Learning Journey</span>`;
    }
    if (p && user.dept) {
      p.innerHTML = `<strong>${user.dept}</strong> &bull; Student ID: <span style="color:#6366f1;font-family:'JetBrains Mono'">${user.roll || 'SH26-AI-042'}</span> &bull; 60-Hour AI/DS Accelerator`;
    }
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  renderRoadmap();
  renderSkills();
  renderBadges();
  personalizeHeader();
});
