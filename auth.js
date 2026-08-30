// ===== SHARDA UNIVERSITY LMS AUTH & ENROLLMENT SYSTEM =====

// Pre-configured Hidden Demo Accounts
const DEMO_ACCOUNTS = {
  student: {
    email: 'student@SHARDA.edu',
    password: 'Student@2026',
    name: 'Aditya Sharma',
    role: 'student',
    dept: 'Artificial Intelligence & Data Science',
    roll: 'SH26-AIDS-042',
    avatar: 'AS'
  },
  trainer: {
    email: 'trainer@SHARDA.edu',
    password: 'Trainer@2026',
    name: 'Dr. Rajesh K.',
    role: 'trainer',
    dept: 'Lead AI & GenAI Mentor',
    roll: 'FAC-AI-001',
    avatar: 'RK'
  },
  admin: {
    email: 'admin@SHARDA.edu',
    password: 'Admin@2026',
    name: 'Academic Dean',
    role: 'admin',
    dept: 'Office of Academic Governance',
    roll: 'ADM-001',
    avatar: 'AD'
  },
  placement: {
    email: 'placement@SHARDA.edu',
    password: 'Placement@2026',
    name: 'Prof. Meenakshi Sundaram',
    role: 'placement',
    dept: 'Head - Corporate Relations & Placements',
    roll: 'PLC-DIR-009',
    avatar: 'MS'
  }
};

// State
let currentAuthTab = 'login';
let selectedRole = 'student';

// ===== INITIALIZE AUTH SYSTEM =====
function initAuthSystem() {
  renderToastContainer();
  checkExistingSession();
  updateLiveEnrollmentStats();
}

// Check logged in user
function checkExistingSession() {
  const sessionUser = getStoredSession();
  renderNavUser(sessionUser);
}

function getStoredSession() {
  try {
    const raw = localStorage.getItem('sharda_lms_auth');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function setStoredSession(user) {
  localStorage.setItem('sharda_lms_auth', JSON.stringify(user));
}

function clearStoredSession() {
  localStorage.removeItem('sharda_lms_auth');
}

// Stored Students List for Live Enrollment Count
function getStoredStudents() {
  try {
    const raw = localStorage.getItem('sharda_lms_students');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function addStoredStudent(student) {
  const list = getStoredStudents();
  list.unshift(student);
  localStorage.setItem('sharda_lms_students', JSON.stringify(list));
  updateLiveEnrollmentStats();
}

// ===== UPDATE LIVE PORTAL STATS =====
function updateLiveEnrollmentStats() {
  const students = getStoredStudents();
  const count = students.length;

  // 1. Enrollment Banner
  const ebText = document.querySelector('.eb-text span');
  if (ebText) {
    if (count > 0) {
      ebText.innerHTML = `<strong>${count} Student${count > 1 ? 's' : ''} Enrolled</strong> &mdash; Cohort 1 starts soon &mdash; Latest: <em>${students[0].name} (${students[0].dept})</em>`;
    } else {
      ebText.innerHTML = `Training has not started yet &mdash; 0 students enrolled &mdash; Be the first to join the 60-Hour AI/DS/GenAI Placement Accelerator`;
    }
  }

  // 2. Hero Code Preview
  const codeLines = document.querySelectorAll('.code-preview span');
  codeLines.forEach(line => {
    if (line.innerHTML.includes('cohort.students_enrolled')) {
      line.innerHTML = `cohort.students_enrolled = <span class="num">${count}</span>`;
    }
  });

  // 3. Mini cards & Attendance Center
  const miniCardEnrolled = document.querySelector('.mini-card.mc-green strong');
  if (miniCardEnrolled) miniCardEnrolled.textContent = count;

  const attCenter = document.querySelector('.att-center strong');
  if (attCenter) attCenter.textContent = count;

  const attCenterTotal = document.querySelector('.att-center span');
  if (attCenterTotal) attCenterTotal.textContent = `/ ${Math.max(count, 60)}`;

  const attSub = document.querySelector('.att-sub');
  if (attSub) {
    attSub.innerHTML = count > 0 
      ? `Cohort Active &bull; <span style="color:#10b981">${count} Registered</span>`
      : `Enrollment open &bull; <span style="color:#94a3b8">Awaiting students</span>`;
  }

  // 4. Leaderboard Empty state / Active state
  const lbCard = document.querySelector('.ss-card .empty-state');
  if (lbCard && count > 0) {
    const listHtml = students.slice(0, 3).map((s, i) => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:12px">
        <span style="display:flex;align-items:center;gap:6px">
          <strong style="color:${i===0?'#f59e0b':i===1?'#94a3b8':'#b45309'}">#${i+1}</strong> ${s.name}
        </span>
        <span style="color:#10b981;font-size:11px;font-weight:600">Enrolled</span>
      </div>
    `).join('');
    lbCard.innerHTML = `<div style="text-align:left;width:100%">${listHtml}</div>`;
  }
}

// ===== RENDER USER IN NAVBAR =====
function renderNavUser(user) {
  const navActions = document.querySelector('.nav-actions');
  if (!navActions) return;

  if (user) {
    const roleColors = {
      student: '#10b981',
      trainer: '#06b6d4',
      admin: '#818cf8',
      placement: '#f59e0b'
    };

    navActions.innerHTML = `
      <div class="user-profile-chip" id="userProfileChip" onclick="toggleUserDropdown(event)">
        <div class="user-avatar-sm" style="background:${roleColors[user.role] || '#6366f1'}">${user.avatar || 'SU'}</div>
        <div style="display:flex;flex-direction:column;text-align:left">
          <span class="user-name-text">${user.name}</span>
          <span class="user-role-badge-sm" style="color:${roleColors[user.role]}">${user.role.toUpperCase()}</span>
        </div>
        <i class="fas fa-chevron-down" style="font-size:10px;color:#94a3b8;margin-left:4px"></i>

        <div class="user-dropdown-menu" id="userDropdownMenu">
          <div style="padding:6px 12px;font-size:11px;color:#94a3b8;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:4px">
            Signed in as<br><strong style="color:#fff">${user.email}</strong>
          </div>
          <a href="progress.html" class="dropdown-item"><i class="fas fa-chart-line" style="color:#10b981"></i> My Learning Dashboard</a>
          <a href="day1.html" class="dropdown-item"><i class="fas fa-book-open" style="color:#6366f1"></i> Day-by-Day Syllabus</a>
          <a href="quiz.html" class="dropdown-item"><i class="fas fa-list-check" style="color:#f59e0b"></i> Assessment Engine</a>
          <button class="dropdown-item logout" onclick="handleLogout()"><i class="fas fa-sign-out-alt"></i> Sign Out</button>
        </div>
      </div>
      <div class="live-badge"><span class="pulse-dot"></span>LIVE</div>
    `;
  } else {
    navActions.innerHTML = `
      <button class="btn btn-ghost" onclick="openAuthModal('login')">
        <i class="fas fa-sign-in-alt"></i> Login
      </button>
      <button class="btn btn-primary btn-sm" onclick="openAuthModal('enroll')" style="padding:7px 14px;border-radius:8px">
        <i class="fas fa-user-plus"></i> Enroll
      </button>
      <div class="live-badge"><span class="pulse-dot"></span>LIVE</div>
    `;
  }
  if (typeof renderThemeButton === 'function') {
    renderThemeButton();
  }
}

function toggleUserDropdown(e) {
  e.stopPropagation();
  const menu = document.getElementById('userDropdownMenu');
  if (menu) menu.classList.toggle('active');
}

document.addEventListener('click', () => {
  const menu = document.getElementById('userDropdownMenu');
  if (menu) menu.classList.remove('active');
});

// ===== OPEN / CLOSE AUTH MODAL =====
function openAuthModal(tab = 'login') {
  currentAuthTab = tab;
  const modalEl = document.getElementById('authModal');
  if (!modalEl) return;

  switchAuthTab(tab);
  modalEl.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
  const modalEl = document.getElementById('authModal');
  if (modalEl) {
    modalEl.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Support existing global calls
window.openModal = function(id) {
  if (id === 'loginModal' || id === 'authModal') {
    openAuthModal('login');
  } else {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }
};

window.closeModal = function(id) {
  if (id === 'loginModal' || id === 'authModal') {
    closeAuthModal();
  } else {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
};

// ===== SWITCH TABS =====
function switchAuthTab(tab) {
  currentAuthTab = tab;
  const loginPane = document.getElementById('authPaneLogin');
  const enrollPane = document.getElementById('authPaneEnroll');
  const tabLoginBtn = document.getElementById('tabBtnLogin');
  const tabEnrollBtn = document.getElementById('tabBtnEnroll');
  const modalTitle = document.getElementById('authModalTitle');
  const modalSub = document.getElementById('authModalSubtitle');

  if (tab === 'login') {
    loginPane.style.display = 'block';
    enrollPane.style.display = 'none';
    tabLoginBtn.classList.add('active');
    tabEnrollBtn.classList.remove('active');
    modalTitle.textContent = 'Welcome Back';
    modalSub.textContent = 'Sign in to access your SHARDA LMS Workspace';
  } else {
    loginPane.style.display = 'none';
    enrollPane.style.display = 'block';
    tabLoginBtn.classList.remove('active');
    tabEnrollBtn.classList.add('active');
    modalTitle.textContent = 'Enroll in Accelerator';
    modalSub.textContent = '60-Hour AI/DS/GenAI Placement Bootcamp';
  }
}

// Toggle hidden demo credentials drawer
function toggleDemoDrawer() {
  const drawer = document.getElementById('demoCredsDrawer');
  const icon = document.getElementById('demoToggleIcon');
  if (!drawer) return;
  drawer.classList.toggle('open');
  if (icon) {
    icon.className = drawer.classList.contains('open') ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
  }
}

// Autofill demo account
function fillDemoAccount(role) {
  const acc = DEMO_ACCOUNTS[role];
  if (!acc) return;

  selectedRole = role;
  // Update role buttons
  document.querySelectorAll('.rs-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.role === role);
  });

  const emailInput = document.getElementById('loginEmail');
  const passInput = document.getElementById('loginPass');

  if (emailInput && passInput) {
    emailInput.value = acc.email;
    passInput.value = acc.password;
    showToast(`Loaded ${acc.role.toUpperCase()} credentials for ${acc.name}`, 'info');
  }
}

// Direct 1-Click Demo Login
function autoLoginDemo(role) {
  fillDemoAccount(role);
  setTimeout(() => {
    handleLoginSubmit(new Event('submit'));
  }, 300);
}

// Password toggle
function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
  } else {
    input.type = 'password';
    btn.innerHTML = '<i class="fas fa-eye"></i>';
  }
}

// ===== LOGIN SUBMISSION =====
function handleLoginSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  const btn = document.getElementById('loginSubmitBtn');
  const form = document.getElementById('loginForm');

  if (!email || !pass) {
    showToast('Please enter both Email and Password.', 'error');
    if (form) form.classList.add('shake-anim');
    setTimeout(() => form && form.classList.remove('shake-anim'), 500);
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Authenticating...';

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In to LMS';

    // Verify against Demo Accounts or custom registered students
    let matchedUser = Object.values(DEMO_ACCOUNTS).find(
      u => (u.email.toLowerCase() === email.toLowerCase() || u.roll.toLowerCase() === email.toLowerCase()) && u.password === pass
    );

    if (!matchedUser) {
      // Check stored custom registered students
      const stored = getStoredStudents();
      const st = stored.find(s => s.email.toLowerCase() === email.toLowerCase() || s.roll.toLowerCase() === email.toLowerCase());
      if (st && (pass === 'Pass@2026' || pass === 'Student@2026' || pass.length >= 4)) {
        matchedUser = st;
      }
    }

    // Default fallback for demo flexibility
    if (!matchedUser) {
      matchedUser = {
        name: email.split('@')[0].toUpperCase(),
        email: email,
        role: selectedRole,
        dept: 'AI / DS Candidate',
        roll: 'SH26-' + Math.floor(1000 + Math.random() * 9000),
        avatar: email.substring(0, 2).toUpperCase()
      };
    }

    setStoredSession(matchedUser);
    renderNavUser(matchedUser);
    closeAuthModal();
    showToast(`Welcome, ${matchedUser.name}! (${matchedUser.role.toUpperCase()})`, 'success');
  }, 700);
}

// ===== ENROLLMENT SUBMISSION =====
function handleEnrollSubmit(e) {
  if (e) e.preventDefault();

  const name = document.getElementById('enrollName').value.trim();
  const email = document.getElementById('enrollEmail').value.trim();
  const roll = document.getElementById('enrollRoll').value.trim();
  const dept = document.getElementById('enrollDept').value;
  const year = document.getElementById('enrollYear').value;
  const track = document.getElementById('enrollTrack').value;
  const github = document.getElementById('enrollGithub').value.trim();
  const form = document.getElementById('enrollForm');
  const btn = document.getElementById('enrollSubmitBtn');

  if (!name || !email || !roll) {
    showToast('Please fill in Name, College Email, and Registration Number.', 'error');
    if (form) form.classList.add('shake-anim');
    setTimeout(() => form && form.classList.remove('shake-anim'), 500);
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Generating Admission Pass...';

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-user-plus"></i> Complete Enrollment';

    const newStudent = {
      name,
      email,
      roll,
      dept,
      year,
      track,
      github: github || 'github.com/candidate',
      role: 'student',
      enrolledAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      avatar: name.split(' ').map(p => p[0]).join('').substring(0, 2).toUpperCase() || 'SU'
    };

    addStoredStudent(newStudent);
    setStoredSession(newStudent);
    renderNavUser(newStudent);

    // Render Digital Pass Screen
    renderEnrollSuccessPass(newStudent);
    showToast(`Congratulations ${name}! You are enrolled in Cohort 1.`, 'success');
  }, 900);
}

// Digital Admit Pass Render
function renderEnrollSuccessPass(student) {
  const pane = document.getElementById('authPaneEnroll');
  if (!pane) return;

  pane.innerHTML = `
    <div class="enroll-pass-card">
      <div class="pass-header">
        <div class="pass-brand">
          <i class="fas fa-graduation-cap" style="color:#6366f1"></i>
          <span>SHARDA UNIVERSITY LMS</span>
        </div>
        <span class="pass-status-pill"><i class="fas fa-check-circle"></i> ADMISSION CONFIRMED</span>
      </div>

      <div class="pass-body">
        <div class="pass-avatar">${student.avatar}</div>
        <div>
          <div class="pass-name">${student.name}</div>
          <div class="pass-meta"><strong>ID:</strong> ${student.roll} &bull; ${student.dept}</div>
          <div class="pass-meta"><strong>Batch:</strong> 60-Hour Placement Accelerator (Cohort 01)</div>
          <span class="pass-track"><i class="fas fa-rocket"></i> ${student.track}</span>
        </div>
      </div>

      <div class="pass-barcode">||| | |||| || ||| |||| | | ||| ||||</div>
      <div style="font-size:11px;color:#94a3b8;margin-bottom:16px">
        Official Digital Admit Pass &bull; Issued on ${student.enrolledAt}
      </div>

      <div style="display:flex;gap:10px">
        <button class="btn btn-primary" onclick="closeAuthModal();window.location.href='day1.html'" style="flex:1;justify-content:center">
          <i class="fas fa-play"></i> Start Day 1 Learning
        </button>
        <button class="btn btn-ghost" onclick="closeAuthModal();window.location.href='progress.html'" style="flex:1;justify-content:center">
          <i class="fas fa-chart-line"></i> View Progress
        </button>
      </div>
    </div>
  `;
}

// ===== LOGOUT =====
function handleLogout() {
  clearStoredSession();
  renderNavUser(null);
  showToast('You have been signed out.', 'info');
}

// ===== TOAST NOTIFICATIONS =====
function renderToastContainer() {
  if (document.getElementById('authToastContainer')) return;
  const cont = document.createElement('div');
  cont.id = 'authToastContainer';
  cont.className = 'auth-toast-container';
  document.body.appendChild(cont);
}

function showToast(message, type = 'info') {
  renderToastContainer();
  const cont = document.getElementById('authToastContainer');
  const toast = document.createElement('div');
  toast.className = `auth-toast ${type}`;

  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };

  toast.innerHTML = `<i class="fas ${icons[type] || 'fa-bell'}"></i> <span>${message}</span>`;
  cont.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Auto init on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initAuthSystem();
});
