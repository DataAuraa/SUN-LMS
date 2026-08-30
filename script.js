
// ===== DATA =====
const CURRICULUM = [
  { day:1, phase:'I', col:'#6366f1', col2:'#8b5cf6', topic:'Python Programming Foundations',
    case:'Employee Attendance & Salary Processing System', deliverable:'Mini Project 01 – Employee Analytics',
    tools:['Python','Jupyter','VS Code'] },
  { day:2, phase:'I', col:'#6366f1', col2:'#8b5cf6', topic:'Python for Data – NumPy & Pandas',
    case:'E-Commerce Sales Analytics (dirty data)', deliverable:'Cleaned Dataset + Notebook',
    tools:['Python','NumPy','Pandas'] },
  { day:3, phase:'I', col:'#6366f1', col2:'#8b5cf6', topic:'Statistics & Exploratory Data Analysis',
    case:'Employee Attrition Analysis', deliverable:'EDA Report',
    tools:['Python','Pandas','Matplotlib','Seaborn'] },
  { day:4, phase:'I', col:'#6366f1', col2:'#8b5cf6', topic:'Data Visualisation & Power BI',
    case:'Retail Business Intelligence Dashboard', deliverable:'Power BI Dashboard',
    tools:['Matplotlib','Seaborn','Power BI'] },
  { day:5, phase:'I', col:'#6366f1', col2:'#8b5cf6', topic:'SQL for Data',
    case:'Banking / E-Commerce Customer Analytics', deliverable:'SQL Challenge – 20 Queries',
    tools:['MySQL','PostgreSQL'] },
  { day:6, phase:'II', col:'#06b6d4', col2:'#0891b2', topic:'Machine Learning I',
    case:'House Price Prediction + Customer Churn', deliverable:'First ML Model',
    tools:['Python','Pandas','Scikit-learn'] },
  { day:7, phase:'II', col:'#06b6d4', col2:'#0891b2', topic:'Machine Learning II',
    case:'Customer Segmentation / Credit Risk', deliverable:'Model Comparison Report',
    tools:['Scikit-learn','Pandas'] },
  { day:8, phase:'II', col:'#06b6d4', col2:'#0891b2', topic:'Deep Learning & NLP Essentials',
    case:'Customer Review Intelligence', deliverable:'NLP Sentiment App',
    tools:['Python','Scikit-learn','Hugging Face'] },
  { day:9, phase:'III', col:'#8b5cf6', col2:'#a78bfa', topic:'Generative AI & LLMs I',
    case:'AI HR Assistant (resume analysis)', deliverable:'LLM Mini Application',
    tools:['LLM API','Python'] },
  { day:10, phase:'III', col:'#8b5cf6', col2:'#a78bfa', topic:'Generative AI & LLMs II',
    case:'University Knowledge Assistant', deliverable:'RAG-based AI Application',
    tools:['Python','Vector DB','LLM API'] },
  { day:11, phase:'IV', col:'#10b981', col2:'#059669', topic:'Capstone Project – Build',
    case:'Industry-style capstone (team of 3–4)', deliverable:'Working Capstone + GitHub Repo + README',
    tools:['Python','SQL','Power BI','GenAI','Streamlit','GitHub'] },
  { day:12, phase:'IV', col:'#10b981', col2:'#059669', topic:'Capstone Presentation & Interview Prep',
    case:'Simulated review board / interview', deliverable:'Presentation + Resume + Portfolio + Mock Interview Score',
    tools:['PowerPoint','GitHub','Resume','Interview Rubric'] },
];

const PHASE_LABELS = { I:'Phase I – Foundation', II:'Phase II – ML & AI', III:'Phase III – GenAI & LLM', IV:'Phase IV – Capstone' };
const PHASE_COLORS = { I:'#6366f1', II:'#06b6d4', III:'#8b5cf6', IV:'#10b981' };

const SKILLS = [
  { name:'Python', rating:0 }, { name:'NumPy / Pandas', rating:0 },
  { name:'Statistics / EDA', rating:0 }, { name:'Power BI', rating:0 },
  { name:'SQL', rating:0 }, { name:'ML', rating:0 },
  { name:'NLP / Deep Learning', rating:0 }, { name:'GenAI / RAG', rating:0 },
  { name:'Capstone', rating:0 }, { name:'Interview', rating:0 },
];

// ===== CURRICULUM RENDER =====
function renderCurriculum(phase) {
  const grid = document.getElementById('curriculumGrid');
  const filtered = phase === 'all' ? CURRICULUM : CURRICULUM.filter(d => d.phase === phase);
  grid.innerHTML = filtered.map(d => `
    <a href="day${d.day}.html" class="day-card" style="--ph-col:${d.col};--ph-col2:${d.col2};text-decoration:none;display:block" data-phase="${d.phase}">
      <span class="phase-badge" style="background:color-mix(in srgb,${d.col} 15%,transparent);color:${d.col};border:1px solid color-mix(in srgb,${d.col} 30%,transparent)">${PHASE_LABELS[d.phase]}</span>
      <div class="day-num">Day ${d.day}</div>
      <div class="day-topic">${d.topic}</div>
      <div class="day-case"><i class="fas fa-building"></i>&nbsp; ${d.case}</div>
      <div class="day-deliverable"><i class="fas fa-box-open"></i><span>${d.deliverable}</span></div>
      <div class="day-tools">${d.tools.map(t=>`<span class="tool-tag">${t}</span>`).join('')}</div>
      <div class="day-card-cta">View Details &rarr;</div>
    </a>
  `).join('');
}

// ===== PHASE TABS =====
function initPhaseTabs() {
  document.querySelectorAll('.phase-tab').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.phase-tab').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      renderCurriculum(this.dataset.phase);
    });
  });
}

// ===== SKILL TABLE =====
function renderSkillTable() {
  const COLORS = { 4:'#10b981', 3:'#06b6d4', 2:'#f59e0b', 1:'#ef4444', 0:'#475569' };
  const TAGS = { 4:'tag-ir', 3:'tag-good', 2:'tag-dev', 1:'tag-fnd', 0:'tag-fnd' };
  const LABELS = { 4:'Industry Ready', 3:'Good', 2:'Developing', 1:'Foundation', 0:'Not Demonstrated' };
  const tbody = document.getElementById('skillTableBody');
  if (!tbody) return;
  tbody.innerHTML = SKILLS.map(s => {
    const dots = [1,2,3,4].map(i =>
      `<div class="skill-dot" style="background:${i<=s.rating?COLORS[s.rating]:'rgba(255,255,255,0.1)'}"></div>`
    ).join('');
    return `<tr>
      <td>${s.name}</td>
      <td><div class="skill-dots">${dots}</div></td>
      <td><span class="${TAGS[s.rating]}">${LABELS[s.rating]}</span></td>
    </tr>`;
  }).join('');
}

// ===== CHARTS =====
function initAttendanceChart() {
  const canvas = document.getElementById('attendanceChart');
  if (!canvas) return;
  new Chart(canvas, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [0, 1],
        backgroundColor: ['rgba(148,163,184,0.3)','rgba(255,255,255,0.05)'],
        // colors overridden above
        borderWidth: 0,
        borderRadius: 4,
      }]
    },
    options: {
      cutout: '72%', plugins: { legend: { display:false }, tooltip: { enabled:false } },
      animation: { duration:1500, easing:'easeOutQuart' }
    }
  });
}

function initRadarChart() {
  const canvas = document.getElementById('radarChart');
  if (!canvas) return;
  new Chart(canvas, {
    type: 'radar',
    data: {
      labels: SKILLS.map(s => s.name),
      datasets: [
        {
          label: 'Current', data: SKILLS.map(() => 0),
          backgroundColor: 'rgba(99,102,241,0.2)', borderColor: '#6366f1',
          pointBackgroundColor: '#6366f1', pointBorderColor: '#fff',
          pointRadius: 5, borderWidth: 2,
        },
        {
          label: 'Target', data: [4,4,4,4,4,4,4,4,4,4],
          backgroundColor: 'rgba(16,185,129,0.06)', borderColor: 'rgba(16,185,129,0.4)',
          pointBackgroundColor: 'rgba(16,185,129,0.4)', pointBorderColor: '#fff',
          pointRadius: 3, borderWidth: 1, borderDash: [4,4],
        }
      ]
    },
    options: {
      scales: {
        r: {
          min:0, max:4,
          grid: { color: 'rgba(255,255,255,0.08)' },
          angleLines: { color: 'rgba(255,255,255,0.08)' },
          pointLabels: { color: '#94a3b8', font: { size:11, family:'Inter' } },
          ticks: { display:false, stepSize:1 }
        }
      },
      plugins: { legend: { labels: { color:'#94a3b8', font: { family:'Inter', size:12 } } } },
      animation: { duration:1500 }
    }
  });
}

// ===== SESSION TIMER (cosmetic) =====
function startTimer() {
  let h=0, m=0, s=0;
  const el = document.getElementById('sessionTimer');
  // Timer paused — training not started
  if(el) el.textContent = '00:00:00';
}

// ===== NAVBAR SCROLL =====
function initNavbar() {
  const nb = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nb.classList.toggle('scrolled', window.scrollY > 60);
    // active link
    const sections = ['home','model','curriculum','session','assessment','placement','analytics','tech','roles'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) current = id;
    });
    document.querySelectorAll('.nav-link').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#'+current);
    });
  });
}

// ===== MOBILE NAV =====
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ===== MODAL =====
function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}

// ===== ROLE SELECTOR IN MODAL =====
function initRoleSelector() {
  document.querySelectorAll('.rs-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.rs-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

// ===== SCROLL ANIMATION =====
function initScrollAnim() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting) { e.target.style.opacity='1'; e.target.style.transform='translateY(0)'; }
    });
  }, { threshold:0.1 });
  document.querySelectorAll('.day-card,.model-card,.tech-card,.role-card,.pt-content,.domain-card').forEach(el => {
    el.style.opacity='0';
    el.style.transform='translateY(24px)';
    el.style.transition='opacity .5s ease,transform .5s ease';
    observer.observe(el);
  });
}

// ===== PRE/POST ASSESSMENT BAR ANIMATION =====
function animatePrePostBars() {
  const section = document.getElementById('assessment');
  if (!section) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.pre-fill').forEach(el => {
          const w = el.parentElement.nextElementSibling ? (parseInt(el.parentElement.nextElementSibling.textContent) / 20 * 100) : 40;
          el.style.width = Math.min(w, 85) + '%';
          el.style.transition = 'width 1.2s ease';
        });
        document.querySelectorAll('.post-fill').forEach(el => {
          const w = el.parentElement.nextElementSibling ? (parseInt(el.parentElement.nextElementSibling.textContent) / 20 * 100) : 75;
          el.style.width = Math.min(w, 95) + '%';
          el.style.transition = 'width 1.5s ease 0.3s';
        });
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  observer.observe(section);
}

// ===== BACK TO TOP BUTTON =====
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 400 ? 'flex' : 'none';
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== DAY CARD NAVIGATION — event delegation fallback =====
document.addEventListener('click', function(e) {
  const card = e.target.closest('.day-card');
  if (!card) return;
  const dayNumEl = card.querySelector('.day-num');
  if (dayNumEl) {
    const match = dayNumEl.textContent.trim().match(/\d+/);
    if (match) { window.location.href = 'day' + match[0] + '.html'; }
  }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderCurriculum('all');
  initPhaseTabs();
  renderSkillTable();
  initAttendanceChart();
  initRadarChart();
  startTimer();
  initNavbar();
  initRoleSelector();
  initScrollAnim();
  animatePrePostBars();
  initBackToTop();
});

