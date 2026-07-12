# ⚡ EnergyWise AI — Smart Home Energy Advisor

> An AI-powered smart home energy management web application integrated with **IBM watsonx Orchestrate** embedded chat widget.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Project Structure](#-project-structure)
- [Features](#-features)
- [IBM watsonx Orchestrate Integration](#-ibm-watsonx-orchestrate-integration)
- [Sections Walkthrough](#-sections-walkthrough)
- [Quick Action Buttons](#-quick-action-buttons)
- [UI Design System](#-ui-design-system)
- [Dark / Light Mode](#-dark--light-mode)
- [How to Run](#-how-to-run)
- [Customization Guide](#-customization-guide)
- [File Reference](#-file-reference)
- [Tech Stack](#-tech-stack)

---

## 🌐 Overview

**EnergyWise AI** is a premium, fully responsive single-page web application that helps homeowners monitor electricity consumption, estimate monthly bills, discover energy-saving tips, and interact with an intelligent AI advisor — all without a backend server or database.

The AI capability is entirely powered by a pre-built agent deployed on **IBM watsonx Orchestrate** (EU-GB region), embedded into the application via the official `wxoLoader` script.

---

## 📁 Project Structure

```
📦 EnergyWise AI
├── index.html     — Full page layout, all sections, watsonx widget mount point
├── style.css      — Glassmorphism UI, CSS variables, dark/light themes, animations
├── script.js      — Data, rendering logic, interactivity, quick actions, live updates
└── README.md      — This file
```

> No build tools, no package manager, no backend. Open `index.html` directly in a browser.

---

## ✨ Features

### 🏠 Landing & Navigation
- Animated **hero section** with floating energy monitor card and live ring gauge
- **Sticky topbar** with search bar, dark/light toggle, notification bell, and avatar
- **Collapsible sidebar** navigation with 8 sections (auto-highlights on scroll)
- **Mobile drawer** with overlay — fully responsive on phones and tablets
- Smooth scroll with offset correction for the fixed topbar

### 📊 Dashboard
- 4 KPI cards — Today's Usage, Estimated Bill, Solar Generated, Carbon Saved
- **Animated counters** that count up from zero on page load
- **Weekly bar chart** (pure CSS, no library)
- **Donut chart** showing appliance share breakdown

### ⚡ Energy Usage
- 12-month sparkline trend chart
- **Peak hours heatmap** (6 PM–10 PM danger zone highlighted)
- **Efficiency score ring** with per-category breakdown bars

### 💰 Bill Estimator
- Slab tariff rate table (Indian DISCOM format)
- Itemized monthly bill breakdown with taxes
- **BEE Star Rating guide** (1–5 stars with efficiency labels)

### 🔌 Appliances (12 cards)
| Appliance | Wattage |
|-----------|---------|
| Air Conditioner | 1500 W |
| Refrigerator | 150 W |
| Washing Machine | 500 W |
| Television | 120 W |
| Geyser | 2000 W |
| LED Lights (5×) | 50 W |
| Ceiling Fan | 75 W |
| Microwave | 1200 W |
| EV Charger | 3300 W |
| Desktop / Laptop | 200 W |
| Induction Cooktop | 1800 W |
| Air Purifier | 45 W |

Clicking any appliance card auto-scrolls to the AI Advisor and sends a pre-filled query.

### 🤖 AI Advisor
- **IBM watsonx Orchestrate** embedded chat widget mounted in `<div id="root">`
- 8 Quick Action buttons that inject prompts directly into the chat input
- Agent status indicator ("Online — IBM watsonx Orchestrate")

### 💡 Tips & Alerts
- 12 energy saving tip cards with estimated monthly savings (₹)
- 5 high/medium/low usage alerts with severity color coding

### 📅 Monthly Bill Analysis
- 12-month card grid (Jan–Dec) with unit consumption and rupee amounts
- High-bill months (May, Jun) highlighted in red

### 🔌 Smart Meter
- Animated live ticker display showing kWh reading
- Meter details: Status, Voltage, Frequency, Power Factor
- 5-step **Electricity Bill Calculation Guide**

### ☀️ Solar & Carbon
- Solar panel sizing recommendations (5 kWp, payback period, subsidy info)
- Carbon footprint semicircle gauge (142 kg CO₂/month equivalent)
- Real-world equivalents (km driven, trees to offset)

### 🌤️ Weather Impact
- Current conditions with AC load increase percentage
- 7-day energy demand forecast (High / Moderate / Low)

### ⚙️ Settings
- Home profile (type, budget, DISCOM)
- Notification toggles (alerts, daily report, bill reminder)
- Display toggles (dark mode, animations, compact view)

---

## 🤖 IBM watsonx Orchestrate Integration

The AI chatbot is **not built inside this project** — it connects to a fully deployed agent on IBM watsonx Orchestrate.

### Configuration (in `index.html` `<head>`)

```javascript
window.wxOConfiguration = {
  orchestrationID: "c0175ebad46242cab454544e6e41c47a_7c78f388-610a-4b78-937b-51c5ae93d6c3",
  hostURL: "https://eu-gb.watson-orchestrate.cloud.ibm.com",
  rootElementID: "root",           // mounts into <div id="root">
  deploymentPlatform: "ibmcloud",
  crn: "crn:v1:bluemix:public:watsonx-orchestrate:eu-gb:a/...",
  chatOptions: {
    agentId: "0d957c6e-9623-4085-becb-5e50ebbd5f65",
    agentEnvironmentId: "488fb9d5-b736-422c-a62f-c2363e7847ce",
  }
};
```

### How the loader works

```
<head> script runs
  └─ Sets window.wxOConfiguration
  └─ setTimeout(0) → dynamically appends <script src="…/wxoLoader.js?embed=true">
       └─ on load → wxoLoader.init()
            └─ Mounts chat UI into <div id="root"> in the AI Advisor section
```

### Widget mount point

```html
<!-- AI Advisor section -->
<div id="root" class="chat-widget-root"></div>
```

The `chat-widget-root` CSS class gives it a `min-height: 520px` full-width container.

---

## ⚡ Quick Action Buttons

Clicking any Quick Action button triggers [`sendToChat(prompt)`](script.js) which:

1. Smooth-scrolls to the **AI Advisor** section
2. Waits 800ms for the widget to be visible
3. Locates the chat input field using multiple CSS selectors
4. Injects the prompt using React-compatible synthetic events
5. Dispatches `Enter` key events to auto-submit
6. Falls back with a **toast notification** if the widget isn't ready

### Available prompts

| Button | Prompt sent to AI |
|--------|------------------|
| 💰 Estimate my electricity bill | `Estimate my electricity bill` |
| 📈 Analyze energy usage | `Analyze my home energy usage` |
| 💡 Saving tips | `Suggest energy saving tips` |
| 🔌 Most power-hungry appliance | `Which appliance consumes the most electricity?` |
| 💸 Reduce bill | `How can I reduce my electricity bill?` |
| ⭐ BEE Ratings | `Explain BEE Star Ratings` |
| 🫧 Washing machine timing | `Best time to use washing machine` |
| ☀️ Solar advice | `Solar panel recommendations` |

---

## 🎨 UI Design System

### CSS Variables (defined in `style.css`)

```css
--accent-1: #00d4aa        /* Teal — primary accent */
--accent-2: #0070f3        /* Blue — secondary accent */
--gradient: linear-gradient(135deg, #00d4aa, #0070f3)
--radius: 16px             /* Card border radius */
--transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
--sidebar-w: 240px
--topbar-h: 64px
```

### Design Principles
- **Glassmorphism** — `backdrop-filter: blur()` + semi-transparent backgrounds
- **CSS-only charts** — bar chart and donut chart built entirely with CSS/SVG
- **Scroll reveal** — `IntersectionObserver` triggers fade-up animations
- **Floating cards** — CSS `@keyframes` with `translateY` loop
- **Animated orbs** — blurred gradient circles drifting in the hero background

---

## 🌙 Dark / Light Mode

Toggle via the **☀️ / 🌙 button** in the topbar or the toggle in Settings.

Theme preference is persisted in `localStorage` key `ew-theme`.

```css
/* Dark (default) */
[data-theme="dark"]  { --bg: #0a0e1a; --text-primary: #f0f4ff; … }

/* Light */
[data-theme="light"] { --bg: #f0f4ff; --text-primary: #0d1117; … }
```

---

## 🚀 How to Run

### Option 1 — Open directly (simplest)

```
Double-click index.html  →  opens in your default browser
```

> The IBM watsonx Orchestrate widget requires an internet connection to load from `https://eu-gb.watson-orchestrate.cloud.ibm.com`.

### Option 2 — Local server (recommended for CORS-free experience)

**Using VS Code Live Server:**
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

**Using Python:**
```bash
# Python 3
python -m http.server 3000
# then open http://localhost:3000
```

**Using Node.js:**
```bash
npx serve .
# then open http://localhost:3000
```

### Option 3 — Deploy to cloud

Upload the three files to any static hosting:

| Platform | Command / Steps |
|----------|----------------|
| **GitHub Pages** | Push to repo → Settings → Pages → Deploy from branch |
| **Netlify** | Drag & drop the folder at netlify.com/drop |
| **Vercel** | `npx vercel` in the project folder |
| **IBM Cloud Object Storage** | Upload as static website bucket |

---

## 🛠 Customization Guide

### Change your DISCOM tariff slabs
Edit the slab table in `index.html` inside `#bill-estimator`:
```html
<tr><td>0 – 100</td><td>₹ 3.50</td></tr>
```

### Add or remove appliances
Edit the `APPLIANCES` array in `script.js`:
```javascript
{ icon: '🖨️', name: 'Printer', watt: '400 W', cost: '₹ 1.9/day', pct: 18,
  prompt: 'How much does my printer cost to run?' },
```

### Add more energy tips
Edit the `TIPS` array in `script.js`:
```javascript
{ icon: '🔋', title: 'Use Battery Storage', desc: 'Store solar energy…', saving: 'Save ₹ 800/month' },
```

### Add more quick action buttons
Add a button anywhere in `index.html` with the `quick-action-btn` class and `data-prompt`:
```html
<button class="btn btn-primary quick-action-btn" data-prompt="Your custom question here">
  Ask AI
</button>
```

### Change accent colors
Update the CSS variables in `style.css`:
```css
:root {
  --accent-1: #00d4aa;   /* change to any color */
  --accent-2: #0070f3;   /* change to any color */
}
```

---

## 📄 File Reference

### `index.html`
| Section | ID | Description |
|---------|----|-------------|
| Hero | `#hero` | Landing, animated stats, floating card |
| Dashboard | `#dashboard` | KPI cards, bar chart, donut chart |
| Energy Usage | `#energy-usage` | Sparkline, peak hours, score ring |
| Bill Estimator | `#bill-estimator` | Slab table, breakdown, BEE ratings |
| Appliances | `#appliances` | 12 appliance cards (rendered by JS) |
| AI Advisor | `#ai-advisor` | Quick actions + `<div id="root">` widget |
| Tips | `#tips` | 12 tip cards + 5 alerts (rendered by JS) |
| Monthly Bills | *(no id)* | 12-month grid (rendered by JS) |
| Smart Meter | *(no id)* | Meter display + calculation guide |
| Solar & Carbon | *(no id)* | Solar stats + carbon gauge |
| Weather | *(no id)* | Current conditions + 7-day forecast |
| Settings | `#settings` | Profile, notifications, display |

### `script.js` — Key functions

| Function | Purpose |
|----------|---------|
| `sendToChat(prompt)` | Injects prompt into watsonx widget & scrolls to AI section |
| `renderAppliances()` | Builds appliance cards from `APPLIANCES` data array |
| `renderTips()` | Builds tip cards from `TIPS` data array |
| `renderAlerts()` | Builds alert items from `ALERTS` data array |
| `renderMonthly()` | Builds monthly bill cards from `MONTHS` data array |
| `animateCounters()` | Counts up hero stats and dashboard KPI values |
| `triggerReveal()` | IntersectionObserver scroll-reveal for `.reveal` elements |
| `initTheme()` | Dark/light toggle with localStorage persistence |
| `initSidebar()` | Sidebar open/close/collapse + active nav on scroll |
| `initSearch()` | Search dropdown with suggestion filtering |
| `showToast(msg, type)` | Displays slide-in toast notification |
| `animateMeter()` | Ticks the smart meter digits live |
| `startLiveUpdates()` | Simulates live energy load changes every 12s |

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (Variables, Grid, Flexbox, Animations) |
| Scripting | Vanilla JavaScript ES6+ (no frameworks) |
| Fonts | Google Fonts — Inter, Space Grotesk |
| Charts | Pure CSS + inline SVG (no chart library) |
| AI Chat | IBM watsonx Orchestrate embedded widget |
| Hosting | Any static host (GitHub Pages, Netlify, Vercel, etc.) |

**No dependencies. No build step. No backend. No database.**

---

## 📜 License

This project was created for the **IBM watsonx Orchestrate Smart Home Energy Advisor** demonstration. The IBM watsonx Orchestrate service and agent are subject to IBM's terms of service.

---

<p align="center">
  Built with ❤️ for a greener planet 🌿 | Powered by IBM watsonx Orchestrate
</p>
