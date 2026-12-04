# 🚀 SM Portfolio — Subramani's Personal Portfolio

A sleek, fully responsive personal portfolio website built with **React + TypeScript + Vite**, featuring smooth animations, dark/light theme toggle, an intro video splash screen, and sections for About, Projects, Gallery, Skills, Certificates, Resume, Blog, and Contact.

---

## 🌐 Live Demo

> _Deployed via Vercel — link goes here_

---

## ✨ Features

- 🎬 **Intro Video Splash** — Cinematic intro screen before the main content loads
- 🌗 **Dark / Light Theme** — Persistent theme toggle with `localStorage`
- 🏠 **Hero Section** — Animated typing effect, role tags, social links, and info cards
- 👤 **About Section** — Scroll-driven image reveal, animated counters, hobbies grid
- 💼 **Projects** — Showcase of AI/ML and software projects
- 🖼️ **Gallery** — Photo gallery with a dedicated full-page gallery viewer
- 🛠️ **Skills** — Visual breakdown of technical skills
- 📜 **Certificates** — Certificates display section
- 📄 **Resume** — Embedded/downloadable resume
- 📝 **Blog** — Curated blog/article section
- 📬 **Contact** — Contact form powered by EmailJS
- 🔢 **Floating Nav** — Always-accessible floating navigation bar
- ⚡ **Framer Motion** — Smooth entrance and scroll animations throughout

---

## 🛠️ Tech Stack

| Category        | Technology                                                                 |
|-----------------|----------------------------------------------------------------------------|
| Framework       | [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| Build Tool      | [Vite](https://vitejs.dev/)                                                |
| Styling         | [Tailwind CSS](https://tailwindcss.com/) + Custom CSS                     |
| Animations      | [Framer Motion](https://www.framer.com/motion/)                           |
| UI Components   | [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| Icons           | [Lucide React](https://lucide.dev/) + [React Icons](https://react-icons.github.io/react-icons/) |
| Email           | [EmailJS](https://www.emailjs.com/)                                       |
| Routing         | [React Router DOM v7](https://reactrouter.com/)                           |
| Deployment      | [Vercel](https://vercel.com/)                                             |

---

## 📁 Project Structure

```
SM-Portfolio/
├── public/                   # Static assets (images, resume, icons, certs, gallery)
│   ├── certs/                # Certificate images
│   └── gallery/              # Gallery images
├── src/
│   ├── assets/               # Personal & Photography assets
│   ├── components/           # All page sections as React components
│   │   ├── Home.tsx          # Hero/landing section
│   │   ├── About.tsx         # About me section
│   │   ├── Projects.tsx      # Projects showcase
│   │   ├── Gallery.tsx       # Gallery section
│   │   ├── GalleryPage.tsx   # Full-page gallery viewer
│   │   ├── Skills.tsx        # Skills section
│   │   ├── Certificates.tsx  # Certificates section
│   │   ├── Resume.tsx        # Resume section
│   │   ├── Blog.tsx          # Blog section
│   │   ├── Contact.tsx       # Contact form
│   │   ├── Navbar.tsx        # Top navigation bar
│   │   ├── FloatingNav.tsx   # Floating navigation
│   │   ├── IntroVideo.tsx    # Intro splash screen
│   │   ├── ThemeToggle.tsx   # Dark/light mode toggle
│   │   └── ui/               # Reusable shadcn/ui components
│   ├── styles/               # Global styles
│   ├── App.tsx               # Root app component
│   └── main.tsx              # Entry point
├── index.html
├── tailwind.config.js
├── vite.config.ts
├── vercel.json               # Vercel deployment config
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/SM-Portfolio.git
cd SM-Portfolio

# Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

Output is in the `build/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 🌍 Deployment

This project is configured for **Vercel** deployment.

```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Simply connect your GitHub repository to Vercel and it will auto-deploy on every push.

---

## 📬 Contact

| Platform   | Link |
|------------|------|
| 📧 Email   | [subramani@email.com](mailto:subramani@email.com) |
| 💼 LinkedIn | [linkedin.com/in/subramani](https://linkedin.com) |
| 🐙 GitHub  | [github.com/subramani](https://github.com) |
| 📸 Instagram | [instagram.com/subramani](https://instagram.com) |

---

## 📄 License

This project is for personal portfolio use. Feel free to use it as inspiration — if you do, a star ⭐ would be appreciated!

---

<p align="center">Made with ❤️ by <strong>Subramani</strong> · © 2026</p>
