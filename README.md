# 🌐 Jana Gokul G — Portfolio Website (React + Vite)

This repository contains the source code for my personal portfolio website, converted to a modern **React (Vite)** architecture.

The website showcases selected projects, technical capabilities, interactive developer CLI console, contact form integrated with Vercel serverless email API (`/api/send-email`), and cache-busted resume access.

---

## 🚀 Key Features

- **React Single-Page Application**: Built with React 18, Vite, and modular component design.
- **Cache-Busted Resume Viewer**: Multi-layer cache clearance for `assets/resume.pdf` (dynamic timestamps `?v=${Date.now()}`, HTTP meta tags, and `vercel.json` no-cache headers) ensuring the latest resume version is always served.
- **Interactive Developer Console**: Terminal shell UI to inspect `whoami`, `education`, `skills`, and `projects`.
- **Dynamic Segmented Skill Meters**: Capability breakdown with animated progress block tracks.
- **Project Filter Tabs**: Filter projects dynamically by category (`All`, `Python`, `React / MERN`).
- **Click-to-Copy Contact Cards**: Instant clipboard copy for email and phone number with feedback toasts.
- **Contact Form & Serverless API**: Direct contact form connected to `/api/send-email`.
- **Spotlight & Custom Cursor**: Dynamic glowing spotlight, particle canvas, and dual-ring neon cursor.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, HTML5, CSS3 (Vanilla CSS Design System with Glassmorphism)
- **Icons**: Lucide React / Modern Vector Icons
- **Backend API**: Node.js Serverless Function (`api/send-email.js` using Resend REST API)
- **Deployment**: Vercel / Static Hosting

---

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Local Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```
