# 🚀 Finech — Next-Gen Finance Infrastructure UI

This project is built with **Next.js 16.1.1 (App Router)** and bootstrapped using `create-next-app`.
The UI is styled with **Tailwind CSS (latest utilities)** and includes custom design layers like:

- **Grey dot structured background** using `.textured-bg`
- **Curved U-shaped gradient sections** using `.u-gradient-bg`
- **Mobile-friendly navbar drawer menu (blank icon placeholder)**
- **Component-based vertical section flow**

---

## 🛠 Getting Started

Run the development server locally:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open the app in your browser when it starts:

- Localhost preview runs on the default Next port
- The page updates automatically when you edit files inside `app/`

---

## 🎨 Tech Stack Used

This is a frontend-focused UI project using:

- **Next.js (React framework for production apps)**
- **Tailwind CSS for styling**
- **next/image for optimized image rendering**
- **next/link for internal routing**
- **Custom CSS layers for gradient + dot structure**

All components are written in `app/components/` and imported into the main page.

---

## 🧠 Project Architecture

The page layout follows this hierarchy:

```
Navbar  →  Hero Section  →  Feature Sections  →  Success Stories  →  Finance CTA  →  Footer
```

- `Navbar` and `HeroCart` span the full screen width and align at edges on mobile
- Other sections manage their own spacing and remain vertically responsive
- Fixed width elements are avoided at mobile breakpoints to prevent layout overflow

---

## 🌐 Deployment

This project is fully compatible with **Vercel deployment**.
