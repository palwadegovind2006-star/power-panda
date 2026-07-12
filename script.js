/* ===================================================
   EnergyWise AI — script.js
   Interactive Smart Home Energy Advisor
   =================================================== */

'use strict';

/* =========================================
   DATA — Appliances, Tips, Alerts, Monthly
   ========================================= */
const APPLIANCES = [
  { icon: '❄️', name: 'Air Conditioner', watt: '1500 W', cost: '₹ 36/day', pct: 95, prompt: 'How many hours should I run my AC to save electricity?' },
  { icon: '🧊', name: 'Refrigerator', watt: '150 W', cost: '₹ 8.6/day', pct: 40, prompt: 'How can I optimize my refrigerator energy usage?' },
  { icon: '🫧', name: 'Washing Machine', watt: '500 W', cost: '₹ 5/use', pct: 30, prompt: 'Best time to use washing machine' },
  { icon: '📺', name: 'Television', watt: '120 W', cost: '₹ 2.9/day', pct: 22, prompt: 'How much electricity does my TV consume?' },
  { icon: '🚿', name: 'Geyser', watt: '2000 W', cost: '₹ 14.4/day', pct: 70, prompt: 'How can I reduce geyser electricity consumption?' },
  { icon: '💡', name: 'LED Lights (5x)', watt: '50 W', cost: '₹ 1.2/day', pct: 15, prompt: 'How much can I save by switching to LED lights?' },
  { icon: '🌀', name: 'Ceiling Fan', watt: '75 W', cost: '₹ 0.9/day', pct: 10, prompt: 'Do ceiling fans save electricity compared to AC?' },
  { icon: '📡', name: 'Microwave', watt: '1200 W', cost: '₹ 4.3/day', pct: 28, prompt: 'How can I use microwave efficiently to save power?' },
  { icon: '🔌', name: 'EV Charger', watt: '3300 W', cost: '₹ 19.8/charge', pct: 80, prompt: 'Best time to charge my EV to reduce electricity bill?' },
  { icon: '🖥️', name: 'Desktop / Laptop', watt: '200 W', cost: '₹ 4.8/day', pct: 25, prompt: 'How much electricity does my computer consume per day?' },
  { icon: '🍳', name: 'Induction Cooktop', watt: '1800 W', cost: '₹ 10.8/day', pct: 60, prompt: 'Is induction cooktop energy efficient?' },
  { icon: '💨', name: 'Air Purifier', watt: '45 W', cost: '₹ 1.1/day', pct: 12, prompt: 'How much power does an air purifier consume?' },
];

const TIPS = [
  { icon: '🌙', title: 'Use Appliances Off-Peak', desc: 'Run heavy appliances like washing machines and dishwashers during off-peak hours (10 PM – 6 AM) to save up to 20% on your bill.', saving: 'Save ₹ 200–400/month' },
  { icon: '🌡️', title: 'AC at 24°C Sweet Spot', desc: 'Setting your AC to 24°C instead of 18°C can reduce AC power consumption by up to 24%. Each degree below 24°C increases consumption by 6%.', saving: 'Save ₹ 300–600/month' },
  { icon: '⭐', title: 'Choose 5-Star Appliances', desc: 'A 5-star BEE rated AC consumes 30% less electricity than a 1-star model. Always check BEE star ratings before buying.', saving: 'Save ₹ 500–1000/year' },
  { icon: '☀️', title: 'Solar Panel Investment', desc: 'A 3-5 kWp solar system can generate 12–20 kWh/day, covering most home needs with payback in 4–5 years and free energy for 20+ years.', saving: 'Save ₹ 1500–2500/month' },
  { icon: '💡', title: 'Switch to LED Everywhere', desc: 'LEDs consume 80% less electricity than incandescent bulbs and last 25x longer. Replace all bulbs to see immediate savings.', saving: 'Save ₹ 100–200/month' },
  { icon: '🚿', title: 'Reduce Geyser Usage', desc: 'Use geyser only when needed. Install a timer to limit heating. A solar water heater can eliminate 20–25% of your electricity bill.', saving: 'Save ₹ 400–800/month' },
  { icon: '🔌', title: 'Kill Standby Power', desc: 'Appliances in standby mode consume 5–10% of your electricity. Unplug chargers, TVs, and set-top boxes when not in use.', saving: 'Save ₹ 80–150/month' },
  { icon: '🌿', title: 'Natural Ventilation', desc: 'Cross-ventilate your home in the morning and evening to reduce AC dependency. Use ceiling fans before turning on AC.', saving: 'Save ₹ 200–500/month' },
  { icon: '🧊', title: 'Fridge Best Practices', desc: 'Keep fridge at 3–4°C, don\'t overfill or leave door open, and keep it away from heat sources. Defrost regularly for efficiency.', saving: 'Save ₹ 50–100/month' },
  { icon: '📊', title: 'Monitor with Smart Meter', desc: 'Use your smart meter app to track real-time usage. Identify peak usage times and shift habits to avoid costly peak tariffs.', saving: 'Save ₹ 150–300/month' },
  { icon: '🌊', title: 'Cold Water Washing', desc: 'Wash clothes in cold water instead of hot — it uses 90% less energy. A full load also saves more than multiple small washes.', saving: 'Save ₹ 100–200/month' },
  { icon: '🏠', title: 'Insulate Your Home', desc: 'Proper insulation (walls, roof, windows) can reduce AC/heating load by 30%. Use thermal curtains and seal gaps around doors.', saving: 'Save ₹ 500–1200/month' },
];

const ALERTS = [
  { level: 'high', icon: '❄️', title: 'AC Running 10+ Hours', desc: 'Air conditioner in bedroom has been running for 11 hours today.', value: '+₹ 54 today' },
  { level: 'high', icon: '🚿', title: 'Geyser Left ON', desc: 'Geyser in bathroom was active for 3 hours without usage detected.', value: '+₹ 43 wasted' },
  { level: 'medium', icon: '📺', title: 'TV Standby Power', desc: 'Television has been in standby mode for 18 hours continuously.', value: '+₹ 8/day' },
  { level: 'medium', icon: '🔌', title: 'Multiple Devices Charging', desc: '5 devices charging simultaneously detected during peak hours.', value: 'Peak tariff zone' },
  { level: 'low', icon: '💡', title: 'Lights ON in Empty Room', desc: 'Living room lights have been on for 4 hours with no motion detected.', value: '+₹ 3 wasted' },
];

const MONTHS = [
  { name: 'Jan', units: '310 kWh', amount: '₹ 2,240', width: 48, high: false },
  { name: 'Feb', units: '290 kWh', amount: '₹ 2,100', width: 44, high: false },
  { name: 'Mar', units: '340 kWh', amount: '₹ 2,480', width: 52, high: false },
  { name: 'Apr', units: '420 kWh', amount: '₹ 3,100', width: 65, high: false },
  { name: 'May', units: '510 kWh', amount: '₹ 3,840', width: 80, high: true },
  { name: 'Jun', units: '480 kWh', amount: '₹ 3,640', width: 74, high: true },
  { name: 'Jul', units: '390 kWh', amount: '₹ 2,900', width: 60, high: false },
  { name: 'Aug', units: '360 kWh', amount: '₹ 2,670', width: 55, high: false },
  { name: 'Sep', units: '400 kWh', amount: '₹ 2,960', width: 62, high: false },
  { name: 'Oct', units: '330 kWh', amount: '₹ 2,380', width: 50, high: false },
  { name: 'Nov', units: '295 kWh', amount: '₹ 2,120', width: 45, high: false },
  { name: 'Dec', units: '320 kWh', amount: '₹ 2,300', width: 49, high: false },
];

const SEARCH_SUGGESTIONS = [
  'How to reduce electricity bill?',
  'BEE Star Rating explained',
  'Solar panel installation guide',
  'Air conditioner energy saving tips',
  'Smart meter reading guide',
  'Peak hours electricity pricing',
  'Carbon footprint calculator',
  'Best energy-efficient appliances',
  'Geyser vs solar water heater',
  'EV charging off-peak hours',
];

/* =========================================
   LOADER
   ========================================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    initAnimations();
    animateCounters();
  }, 2000);
});

/* =========================================
   TOAST NOTIFICATIONS
   ========================================= */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 360);
  }, 4000);
}

/* =========================================
   THEME TOGGLE
   ========================================= */
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const darkToggle = document.getElementById('settings-dark-toggle');
  const saved = localStorage.getItem('ew-theme') || 'dark';

  applyTheme(saved);

  btn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(`Switched to ${next === 'dark' ? '🌙 Dark' : '☀️ Light'} mode`, 'info');
  });

  darkToggle?.addEventListener('change', () => {
    applyTheme(darkToggle.checked ? 'dark' : 'light');
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('ew-theme', theme);
  const icon = document.getElementById('theme-icon');
  const darkToggle = document.getElementById('settings-dark-toggle');
  if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  if (darkToggle) darkToggle.checked = theme === 'dark';
}

/* =========================================
   SIDEBAR TOGGLE
   ========================================= */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const menuBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('sidebar-close');
  const isMobile = () => window.innerWidth <= 1024;

  function openSidebar() {
    sidebar?.classList.add('open');
    sidebar?.classList.remove('collapsed');
    if (isMobile()) overlay?.classList.add('show');
  }

  function closeSidebar() {
    if (isMobile()) {
      sidebar?.classList.remove('open');
      overlay?.classList.remove('show');
    } else {
      sidebar?.classList.add('collapsed');
      document.querySelector('.topbar')?.classList.add('full-width');
      document.querySelector('.main-content')?.classList.add('full-width');
      document.querySelector('.footer')?.classList.add('full-width');
    }
  }

  menuBtn?.addEventListener('click', () => {
    if (isMobile()) {
      sidebar?.classList.contains('open') ? closeSidebar() : openSidebar();
    } else {
      if (sidebar?.classList.contains('collapsed')) {
        sidebar.classList.remove('collapsed');
        document.querySelector('.topbar')?.classList.remove('full-width');
        document.querySelector('.main-content')?.classList.remove('full-width');
        document.querySelector('.footer')?.classList.remove('full-width');
      } else {
        closeSidebar();
      }
    }
  });

  closeBtn?.addEventListener('click', closeSidebar);
  overlay?.addEventListener('click', closeSidebar);

  // Active nav highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-item[data-section]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY + 100 >= s.offsetTop) current = s.id;
    });
    navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.section === current);
    });
  }, { passive: true });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (isMobile()) closeSidebar();
    });
  });
}

/* =========================================
   RENDER APPLIANCES
   ========================================= */
function renderAppliances() {
  const grid = document.getElementById('appliance-grid');
  if (!grid) return;

  grid.innerHTML = APPLIANCES.map(a => `
    <div class="appliance-card reveal" onclick="sendToChat('${a.prompt}')">
      <span class="appliance-icon">${a.icon}</span>
      <div class="appliance-name">${a.name}</div>
      <div class="appliance-watt">${a.watt}</div>
      <div class="appliance-cost">${a.cost}</div>
      <div class="appliance-bar-wrap">
        <div class="appliance-bar-fill" style="width:${a.pct}%"></div>
      </div>
    </div>
  `).join('');

  // Re-trigger reveal for dynamically rendered cards
  triggerReveal();
}

/* =========================================
   RENDER TIPS
   ========================================= */
function renderTips() {
  const grid = document.getElementById('tips-grid');
  if (!grid) return;

  grid.innerHTML = TIPS.map(t => `
    <div class="tip-card reveal">
      <span class="tip-icon">${t.icon}</span>
      <div class="tip-title">${t.title}</div>
      <div class="tip-desc">${t.desc}</div>
      <span class="tip-saving">💚 ${t.saving}</span>
    </div>
  `).join('');

  triggerReveal();
}

/* =========================================
   RENDER ALERTS
   ========================================= */
function renderAlerts() {
  const list = document.getElementById('alerts-list');
  if (!list) return;

  list.innerHTML = ALERTS.map(a => `
    <div class="alert-item ${a.level} reveal">
      <span class="alert-icon">${a.icon}</span>
      <div class="alert-body">
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
      </div>
      <span class="alert-value">${a.value}</span>
    </div>
  `).join('');

  triggerReveal();
}

/* =========================================
   RENDER MONTHLY BILLS
   ========================================= */
function renderMonthly() {
  const grid = document.getElementById('monthly-grid');
  if (!grid) return;

  grid.innerHTML = MONTHS.map(m => `
    <div class="month-card reveal ${m.high ? 'high' : ''}" title="${m.name}: ${m.units}">
      <div class="month-name">${m.name}</div>
      <div class="month-units">${m.units}</div>
      <div class="month-amount">${m.amount}</div>
      <div class="month-bar" style="width:${m.width}%"></div>
    </div>
  `).join('');

  triggerReveal();
}

/* =========================================
   QUICK ACTION BUTTONS → send to chat
   ========================================= */
function initQuickActions() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.quick-action-btn');
    if (!btn) return;
    const prompt = btn.dataset.prompt;
    if (prompt) {
      sendToChat(prompt);
    }
  });
}

function sendToChat(prompt) {
  // Navigate to AI Advisor section
  const section = document.getElementById('ai-advisor');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // IBM watsonx Orchestrate widget input targeting
  setTimeout(() => {
    // Try to find the watsonx Orchestrate embedded chat input
    const root = document.getElementById('root');
    const selectors = [
      'input[type="text"]',
      'textarea',
      '[contenteditable="true"]',
      'input[placeholder*="message"]',
      'input[placeholder*="Message"]',
      'input[placeholder*="question"]',
    ];

    let inputEl = null;
    for (const sel of selectors) {
      inputEl = root?.querySelector(sel);
      if (inputEl) break;
    }

    if (inputEl) {
      // Set value using React-compatible setter
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype, 'value'
      ) || Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype, 'value'
      );
      if (nativeSetter && nativeSetter.set) {
        nativeSetter.set.call(inputEl, prompt);
        inputEl.dispatchEvent(new Event('input', { bubbles: true }));
        inputEl.dispatchEvent(new Event('change', { bubbles: true }));
      } else {
        inputEl.value = prompt;
        inputEl.dispatchEvent(new Event('input', { bubbles: true }));
      }
      inputEl.focus();

      // Attempt to auto-submit
      setTimeout(() => {
        // Try Enter key
        inputEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
        inputEl.dispatchEvent(new KeyboardEvent('keypress', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
        inputEl.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));

        // Also try clicking a send button
        const sendSelectors = [
          'button[type="submit"]',
          'button[aria-label*="Send"]',
          'button[aria-label*="send"]',
          'button[title*="Send"]',
          '.send-btn', '[data-testid="send-button"]',
        ];
        for (const sel of sendSelectors) {
          const btn = root?.querySelector(sel);
          if (btn) { btn.click(); break; }
        }
      }, 150);

      showToast(`📨 Sent to AI: "${prompt.substring(0, 48)}…"`, 'success');
    } else {
      // Widget not yet loaded or uses iframe — show toast guidance
      showToast(`💬 AI Advisor: "${prompt.substring(0, 50)}" — type this in the chat below!`, 'info');
    }
  }, 800);
}

/* =========================================
   SEARCH BAR
   ========================================= */
function initSearch() {
  const input = document.getElementById('search-input');
  const dropdown = document.getElementById('search-dropdown');
  if (!input || !dropdown) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { dropdown.classList.add('hidden'); return; }

    const matches = SEARCH_SUGGESTIONS.filter(s => s.toLowerCase().includes(q));
    if (!matches.length) { dropdown.classList.add('hidden'); return; }

    dropdown.innerHTML = matches.slice(0, 6).map(m => `
      <div class="search-item" data-query="${m}">${m}</div>
    `).join('');
    dropdown.classList.remove('hidden');
  });

  dropdown.addEventListener('click', e => {
    const item = e.target.closest('.search-item');
    if (!item) return;
    const query = item.dataset.query;
    input.value = query;
    dropdown.classList.add('hidden');
    sendToChat(query);
  });

  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && input.value.trim()) {
      dropdown.classList.add('hidden');
      sendToChat(input.value.trim());
    }
  });
}

/* =========================================
   ANIMATED COUNTERS
   ========================================= */
function animateCounters() {
  const elements = document.querySelectorAll('.stat-num, .count-anim');
  elements.forEach(el => {
    const target = parseFloat(el.dataset.target);
    const isFloat = String(target).includes('.');
    const duration = 2000;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = target * ease;
      el.textContent = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* =========================================
   SCROLL REVEAL ANIMATIONS
   ========================================= */
function triggerReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

function initAnimations() {
  triggerReveal();
  window.addEventListener('scroll', () => triggerReveal(), { passive: true });
}

/* =========================================
   METER DIGITS TICKER ANIMATION
   ========================================= */
function animateMeter() {
  const digits = document.querySelector('.meter-digits');
  if (!digits) return;
  let value = 486.3;
  setInterval(() => {
    value += (Math.random() * 0.02).toFixed(3) * 1;
    const parts = value.toFixed(1).toString().split('.');
    const intPart = parts[0].padStart(5, '0').split('').join(' ');
    digits.textContent = `${intPart} . ${parts[1]}`;
  }, 3000);
}

/* =========================================
   SETTINGS DARK TOGGLE SYNC
   ========================================= */
function initSettingsSync() {
  const darkToggle = document.getElementById('settings-dark-toggle');
  if (darkToggle) {
    darkToggle.addEventListener('change', () => {
      applyTheme(darkToggle.checked ? 'dark' : 'light');
      showToast(darkToggle.checked ? '🌙 Dark mode enabled' : '☀️ Light mode enabled', 'info');
    });
  }
}

/* =========================================
   SMOOTH SCROLL FOR NAV LINKS
   ========================================= */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h') || '64');
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* =========================================
   APPLIANCE CARD CLICK HIGHLIGHT
   ========================================= */
function initApplianceHighlight() {
  document.addEventListener('click', e => {
    const card = e.target.closest('.appliance-card');
    if (!card) return;
    document.querySelectorAll('.appliance-card').forEach(c => c.style.borderColor = '');
    card.style.borderColor = 'var(--accent-1)';
    setTimeout(() => { card.style.borderColor = ''; }, 2000);
  });
}

/* =========================================
   MONTH CARD CLICK
   ========================================= */
function initMonthCards() {
  document.addEventListener('click', e => {
    const card = e.target.closest('.month-card');
    if (!card || !card.closest('#monthly-grid')) return;
    document.querySelectorAll('.month-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    showToast(`📊 ${card.querySelector('.month-name').textContent}: ${card.querySelector('.month-amount').textContent}`, 'info');
  });
}

/* =========================================
   DYNAMIC WELCOME TOAST
   ========================================= */
function showWelcomeMessages() {
  const messages = [
    { msg: '👋 Welcome to EnergyWise AI! Your smart energy advisor is ready.', type: 'success', delay: 500 },
    { msg: '⚡ AI Agent connected via IBM watsonx Orchestrate', type: 'info', delay: 2500 },
    { msg: '🌿 You\'ve saved 3.9 kg CO₂ this month — great job!', type: 'success', delay: 5000 },
  ];
  messages.forEach(({ msg, type, delay }) => {
    setTimeout(() => showToast(msg, type), delay);
  });
}

/* =========================================
   ENERGY RING ANIMATION ON LOAD
   ========================================= */
function animateRing() {
  const arc = document.querySelector('.ring-arc');
  if (!arc) return;
  // Animate from full offset to target
  arc.style.strokeDashoffset = '414';
  setTimeout(() => {
    arc.style.strokeDashoffset = '100';
  }, 800);
}

/* =========================================
   PERIODIC LIVE DATA SIMULATION
   ========================================= */
function startLiveUpdates() {
  const ringValue = document.querySelector('.ring-value');
  if (!ringValue) return;

  setInterval(() => {
    const load = (2.8 + Math.random() * 0.8).toFixed(1);
    if (ringValue) ringValue.textContent = load;
    // Randomly show alerts
    if (Math.random() < 0.15) {
      const msgs = [
        { t: '⚡ AC load spike detected!', k: 'warning' },
        { t: '☀️ Solar generation optimal — 1.4 kW', k: 'success' },
        { t: '💡 Tip: Off-peak hours start in 2 hours', k: 'info' },
      ];
      const m = msgs[Math.floor(Math.random() * msgs.length)];
      showToast(m.t, m.k);
    }
  }, 12000);
}

/* =========================================
   INIT — Entry Point
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  // Render dynamic content
  renderAppliances();
  renderTips();
  renderAlerts();
  renderMonthly();

  // Init UI behaviors
  initTheme();
  initSidebar();
  initQuickActions();
  initSearch();
  initSmoothScroll();
  initApplianceHighlight();
  initMonthCards();
  initSettingsSync();

  // Animations & live updates
  animateRing();
  animateMeter();
  startLiveUpdates();

  // Welcome toasts (after loader hides)
  setTimeout(showWelcomeMessages, 2200);

  // Initial reveal pass (for elements already in view)
  setTimeout(triggerReveal, 100);
});
