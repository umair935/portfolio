# Portfolio

Personal portfolio site of Umair Aslam, Flutter developer and cloud intern.

**Live:** https://umair935-portfolio.vercel.app

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

## About

A single-page site with sections for experience, skills, projects and contact. It is plain HTML, CSS and JavaScript with no framework and no build step, so it loads fast and deploys as static files.

Features:

- Typewriter hero, scroll-reveal animations and a responsive mobile menu
- Project cards linking to the GitHub repositories
- Downloadable résumé (`assets/Umair_Aslam_CV.pdf`)
- Contact form

## Structure

```
index.html    page content and sections
style.css     layout, theme and animations
script.js     typewriter, reveal-on-scroll, mobile menu, contact form
assets/       résumé PDF
```

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deployment

Hosted on Vercel as a static site. Every push to `main` triggers a new production deploy.
