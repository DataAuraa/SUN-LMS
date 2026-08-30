// ===== SHARDA UNIVERSITY THEME SWITCHER ENGINE =====

const THEMES = {
  dark: {
    id: 'dark',
    name: 'Midnight Obsidian',
    sub: 'Default Dark Cyber',
    icon: 'fa-moon',
    dotClass: 'dot-dark'
  },
  light: {
    id: 'light',
    name: 'Clean Pearl',
    sub: 'Campus Daylight Light',
    icon: 'fa-sun',
    dotClass: 'dot-light'
  },
  cyber: {
    id: 'cyber',
    name: 'Cyber Neon',
    sub: 'Matrix Terminal Mode',
    icon: 'fa-terminal',
    dotClass: 'dot-cyber'
  }
};

const THEME_STORAGE_KEY = 'sharda_lms_theme';

// 1. Immediately apply theme before DOM full render to prevent flash
(function preApplyTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {}
})();

// 2. Initialize Theme Switcher Widget in Navbar
function initThemeSwitcher() {
  const currentTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
  applyTheme(currentTheme, false);
  renderThemeButton();
}

function getActiveTheme() {
  return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
}

function applyTheme(themeId, notify = true) {
  if (!THEMES[themeId]) themeId = 'dark';
  document.documentElement.setAttribute('data-theme', themeId);
  localStorage.setItem(THEME_STORAGE_KEY, themeId);

  // Update Icon
  const iconEl = document.getElementById('themeSwitchIcon');
  if (iconEl) {
    iconEl.className = `fas ${THEMES[themeId].icon}`;
  }

  // Update dropdown options
  document.querySelectorAll('.theme-opt-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === themeId);
  });

  if (notify && typeof window.showToast === 'function') {
    window.showToast(`Theme switched to ${THEMES[themeId].name}`, 'info');
  }
}

// Toggle between Dark and Light mode directly on click
function toggleNextTheme(e) {
  if (e) e.stopPropagation();
  const current = getActiveTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next, true);
}

// Toggle theme dropdown menu
function toggleThemeDropdown(e) {
  if (e) e.stopPropagation();
  const dropdown = document.getElementById('themeDropdown');
  if (dropdown) {
    dropdown.classList.toggle('open');
  }
}

// Render theme button in navbar
function renderThemeButton() {
  // Check if button is already in DOM
  if (document.getElementById('themeSwitchBtn')) return;

  const current = getActiveTheme();
  const navActions = document.querySelector('.nav-actions') || 
                     document.querySelector('.tech-nav-inner') || 
                     document.querySelector('.prog-nav-actions') ||
                     document.querySelector('.day-nav .day-nav-inner');

  if (!navActions) return;

  const themeWrap = document.createElement('div');
  themeWrap.style.position = 'relative';
  themeWrap.style.display = 'inline-flex';
  themeWrap.style.alignItems = 'center';

  themeWrap.innerHTML = `
    <button class="theme-switch-btn" id="themeSwitchBtn" onclick="toggleThemeDropdown(event)" title="Toggle Portal Theme (Dark / Light / Cyber)">
      <i class="fas ${THEMES[current].icon}" id="themeSwitchIcon"></i>
    </button>
    <div class="theme-dropdown" id="themeDropdown">
      <div style="padding:6px 12px;font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;border-bottom:1px solid var(--border);margin-bottom:4px">
        Select Portal Theme
      </div>
      <button class="theme-opt-btn ${current==='dark'?'active':''}" data-theme="dark" onclick="applyTheme('dark');toggleThemeDropdown()">
        <div class="theme-opt-left">
          <span class="theme-preview-dot dot-dark"></span>
          <div>
            <div>Midnight Obsidian</div>
            <span style="font-size:10px;opacity:.7">Default Cyber Dark</span>
          </div>
        </div>
        <i class="fas fa-moon" style="font-size:11px"></i>
      </button>

      <button class="theme-opt-btn ${current==='light'?'active':''}" data-theme="light" onclick="applyTheme('light');toggleThemeDropdown()">
        <div class="theme-opt-left">
          <span class="theme-preview-dot dot-light"></span>
          <div>
            <div>Clean Pearl Light</div>
            <span style="font-size:10px;opacity:.7">Modern Campus Light</span>
          </div>
        </div>
        <i class="fas fa-sun" style="font-size:11px;color:#f59e0b"></i>
      </button>

      <button class="theme-opt-btn ${current==='cyber'?'active':''}" data-theme="cyber" onclick="applyTheme('cyber');toggleThemeDropdown()">
        <div class="theme-opt-left">
          <span class="theme-preview-dot dot-cyber"></span>
          <div>
            <div>Cyber Neon</div>
            <span style="font-size:10px;opacity:.7">Terminal Emerald</span>
          </div>
        </div>
        <i class="fas fa-terminal" style="font-size:11px;color:#10b981"></i>
      </button>
    </div>
  `;

  // Insert before the first item or live badge
  navActions.insertBefore(themeWrap, navActions.firstChild);
}

// Close dropdown on outside click
document.addEventListener('click', () => {
  const dropdown = document.getElementById('themeDropdown');
  if (dropdown) dropdown.classList.remove('open');
});

// Keyboard shortcut (Alt + T or 't' key)
document.addEventListener('keydown', (e) => {
  if (e.altKey && (e.key === 't' || e.key === 'T')) {
    e.preventDefault();
    toggleNextTheme();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
});
