# 🌿 CarbonLite — Personal Carbon Footprint Tracker

A full-stack internship project that helps users **measure, track, and understand** their personal carbon emissions through surveys, logs, goals, and badges.  
Clean UI, focused scope, and easy-to-follow developer notes — ready for an internship demo.

Badges: 🚀 Internship Project · 🎓 Student-Built · 🛠️ Full-Stack

---

## ✨ Project Overview

CarbonLite collects lifestyle data via surveys, computes estimated carbon emissions, and shows insights on a friendly dashboard.  
Users can track daily emissions, view recent logs, monitor goal progress, and earn badges.

Note: The **Marketplace** and **Leaderboard** are implemented as **frontend UI simulations only** for the internship demo.

---

## 🎯 Key Features

### Core (Fully Implemented)
- ✅ User registration & login (Spring Security — basic, no JWT)  
- ✅ Lifestyle survey (transport, diet, home energy, waste)  
- ✅ Automatic carbon emission calculation on survey submit  
- ✅ Carbon logs saved per survey submission  
- ✅ Dashboard:
  - Today’s total emission (KPI)
  - Recent carbon logs
  - Weekly average (calculated on frontend)
  - Goal progress (circular progress UI)
  - Badge display
  - High-emission alert when daily target is exceeded

### UI-Only (Internship Demo Scope)
- 🛒 Eco marketplace UI (no backend transactions)  
- 🏆 Leaderboard UI (mocked/static data)

---

## 🧩 Tech Stack

**Frontend**
- React.js · Tailwind CSS · JavaScript (ES6)

**Backend**
- Java · Spring Boot · Spring Data JPA · Spring Security (basic)

**Database**
- MySQL

**Tools**
- Maven · npm · Git & GitHub

---

## 🔁 Frontend-only clarification (important)

The following are UI simulations only and do not have backend APIs:
- Marketplace (product listings, details, mocked “redeem”)  
- Leaderboard (mock top-users)  
All other features (auth, surveys, logs, goals, badges) are backed by Spring Boot + MySQL.

---

## 🖥️ Application Flow (user view)

1. Register and log in  
2. Complete the lifestyle survey  
3. Emissions are calculated and saved as a carbon log  
4. Dashboard updates with today’s emission, recent logs, goal progress, and badges  
5. Explore Marketplace and Leaderboard (UI demo)

---

## ⚡ Quick Start (high level)

1. Create a MySQL database for the project.  
2. Configure the backend with your database credentials.  
3. Run the Spring Boot backend.  
4. Configure the frontend API base URL (development env).  
5. Start the React frontend and open the app in your browser.

(If you want exact commands and sample config files, I can add a short developer appendix.)

---

## 🎨 UI Highlights

- Dashboard: large KPI (today’s emission), circular goal progress, recent logs, alerts  
- Survey: grouped questions, clean input flow, shows estimated emission on submit  
- Goals: visual progress ring and percent  
- Badges: earned achievements with icons and tooltips  
- Marketplace: product cards & modals (UI-only)  
- Leaderboard: mock top users (UI-only)  

---

## 📈 Milestone Mapping

- Milestone 1 — Authentication & project setup  
- Milestone 2 — Lifestyle survey, emission calculation, carbon logs  
- Milestone 3 — Dashboard, goals, badges  
- Milestone 4 — Marketplace UI (frontend simulation), alerts, final polish

---

## 🚀 Future Improvements

- Add backend APIs for marketplace & leaderboard  
- JWT-based authentication or OAuth2  
- Use real emissions datasets / external APIs for calculations  
- Add charts for weekly/monthly trends  
- Automated tests (JUnit / React Testing Library)  
- Docker + docker-compose for easy dev setup

---

## ⚖️ License

This project is licensed under the **MIT License**. See the `LICENSE` file for the full text.

---

## 👤 Author

**Manjunath G K** — Internship Project · Full-Stack Development

🔗 LinkedIn: https://www.linkedin.com/in/manjunath-g-k
