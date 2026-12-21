# Portfolio

Personal portfolio of Umair Aslam, cloud and Flutter developer.

**Live:** https://umair935-portfolio.vercel.app

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

## What is on the site

- Featured projects and a list of all projects that can be filtered by area
- A case study page for each project (problem, approach, architecture, features, my role, stack) with its own link, for example `/#/work/pingboard`
- Experience, skills, education, certifications and contact details
- Light and dark themes, keyboard navigation, reduced motion support and a layout that works on small phones

It is plain HTML, CSS and JavaScript with no framework and no build step.

## Structure

```
index.html          page markup and static content
css/style.css       design tokens, layout, themes, animations
js/data.js          projects and skills, the single place to add or edit work
js/main.js          featured projects, project list and filters, case study view, skills
assets/             résumé PDF, project screenshots, social image
cv/build_cv.py      builds the résumé PDF
404.html            not-found page
vercel.json         clean URLs, caching and security headers
```

## Adding a project

Add an object to `window.PROJECTS` in `js/data.js` with a title, area, summary, problem, solution, features, role and stack. Screenshots go in `assets/img/projects/` as WebP. Every tool listed in a project's `stack` that also appears in `window.SKILLS` is linked automatically in the stack map.

## Updating the résumé

Edit the content lists in `cv/build_cv.py` and run `python cv/build_cv.py` (needs `reportlab` and the Carlito font). It writes `assets/Umair_Aslam_CV.pdf`.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deployment

Static site on Vercel. Every push to `main` deploys to production; other branches get preview URLs.

## License

MIT
