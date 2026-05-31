# WanderLog 🌍

A modern travel bucket list app built with **React + Vite**. Explore countries, manage your travel wishlist, and track places you've visited.

## 🎯 Features

✅ **Authentication**
- Secure login & signup with form validation
- Session persistence via localStorage
- Protected routes for authenticated users

✅ **Country Explorer**
- Browse ~250 countries from REST Countries API
- Real-time search by country name or code
- Filter by 6 world regions (Africa, Americas, Asia, Europe, Oceania, Antarctic)
- Country cards with flags, population, and region info

✅ **Country Details**
- Full country information (capital, population, languages, timezones)
- Neighboring countries display
- Add/remove from bucket list
- Mark countries as visited
- Persistent bucket list storage

✅ **Responsive Design**
- Mobile-first Tailwind CSS
- Works perfectly on desktop, tablet, and mobile
- Clean, modern UI with intuitive navigation

---

## 🛠️ Tech Stack

- **React 18.2** - UI library
- **Vite 4.3** - Fast build tool
- **Tailwind CSS 3.3** - Utility-first CSS
- **Fetch API** - HTTP requests (no external dependencies)
- **Context API** - Global state management

---

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/wanderlog.git
cd wanderlog

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev