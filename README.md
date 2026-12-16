# Anum Khan | Portfolio

A responsive, animated personal portfolio built with plain HTML, CSS and JavaScript (no build step).

**Live site:** https://anumkha9n-stack.github.io/portfolio/
**Repository:** https://github.com/anumkha9n-stack/portfolio

## Features
- Animated particle-network background, floating blobs, orbiting skill chips
- Typing effect, scroll-reveal, animated counters, 3D card tilt
- Dark / light theme toggle, mobile menu, scroll progress bar
- Resume download (PDF and Word) from `assets/`
- Sections: About, Skills, Projects, Education, Certifications, Contact

## Project structure
```
.
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── Anum_Khan_Resume.pdf
│   └── Anum_Khan_Resume.docx
├── Dockerfile
└── .dockerignore
```

## Run locally with Docker
```bash
docker build -t anum-portfolio .
docker run -d --name portfolio -p 8080:80 anum-portfolio
```
Open http://localhost:8080

Useful commands:
```bash
docker images
docker ps
docker logs portfolio
docker stop portfolio && docker rm portfolio
```

## Deploy with GitHub Pages
Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)`**.
The site is then served at `https://anumkha9n-stack.github.io/portfolio/`.

## Contact
anum.khan.work@gmail.com · [LinkedIn](https://www.linkedin.com/in/anum-khan-75b946404) · [GitHub](https://github.com/anumkha9n-stack)
