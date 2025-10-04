# Sahil Kayastha - Portfolio

A modern, responsive portfolio website built with Astro, featuring a dark theme with glassmorphism effects and smooth scroll animations.

## 🚀 Live Demo

Visit the live portfolio: [https://kayasthasahil.github.io/SahilKayastha/](https://kayasthasahil.github.io/SahilKayastha/)

## 🛠️ Tech Stack

- **Framework**: [Astro](https://astro.build/) - Modern static site generator
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Content**: Markdown with Astro Content Collections
- **Deployment**: GitHub Pages with GitHub Actions
- **Animation**: IntersectionObserver API for scroll animations

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/          # Reusable Astro components
│   │   └── ProjectCard.astro
│   ├── content/            # Content collections
│   │   └── projects/       # Project markdown files
│   ├── layouts/            # Page layouts
│   │   └── MainLayout.astro
│   ├── pages/              # Astro pages
│   │   ├── index.astro     # Homepage
│   │   ├── about.astro     # About page
│   │   └── projects/       # Dynamic project pages
│   ├── scripts/            # JavaScript files
│   │   └── scrollAnimations.js
│   └── styles/             # Global styles
│       └── global.css
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions deployment
└── public/                 # Static assets
```

## 🎨 Features

- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **Dark Theme**: Modern dark theme with gradient backgrounds
- **Glassmorphism Effects**: Semi-transparent, blurred background elements
- **Scroll Animations**: Subtle fade-in animations using IntersectionObserver
- **Content Management**: Easy project management with Markdown files
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Performance**: Fast loading with static site generation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/KayasthaSahil/SahilKayastha.git
cd SahilKayastha
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:4321](http://localhost:4321) in your browser

### Building for Production

```bash
npm run build
```

The built site will be in the `dist/` directory.

## 📝 Adding Projects

1. Create a new Markdown file in `src/content/projects/`
2. Use the following frontmatter structure:

```yaml
---
title: "Project Title"
description: "Brief project description"
publishDate: 2024-01-15
tags: ["React", "TypeScript", "Astro"]
imageSrc: "/images/project-image.jpg"
imageAlt: "Project screenshot"
githubUrl: "https://github.com/username/project"
liveUrl: "https://project-demo.com"
---

# Project Case Study

Write your detailed case study using the STAR method (Situation, Task, Action, Result).
```

## 🚀 Deployment

This portfolio is automatically deployed to GitHub Pages using GitHub Actions. Every push to the `main` branch triggers a new deployment.

### Manual Deployment

1. Build the project: `npm run build`
2. Push to the `main` branch
3. GitHub Actions will automatically deploy to GitHub Pages

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📧 Contact

- **Email**: kayasthasahil07@gmail.com
- **LinkedIn**: [linkedin.com/in/sahil-kayastha](https://linkedin.com/in/sahil-kayastha)
- **GitHub**: [github.com/KayasthaSahil](https://github.com/KayasthaSahil)

---

Built with ❤️ by [Sahil Kayastha](https://github.com/KayasthaSahil)