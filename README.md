# Farhat Irshad — Software Engineer & AI Developer Portfolio

Modern, responsive portfolio website for **Farhat Irshad** — Software Engineer, Agentic AI Developer, Generative AI Engineer, and Full-Stack Developer (Team Lead @ Virtual Code Tech).

## Architecture Overview

- **Frontend (`src/`)**: React 19 SPA with React Router, modular section architecture (`HeroSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `ContactSection`), centralized data (`src/data/portfolioData.js`), interactive project showcase modal, WhatsApp deep-link (`+923075981461`), and responsive dark-glass UI.
- **Backend Email API (`server/`)**: Express + Nodemailer service (`POST /api/contact`) with CORS origin controls, Helmet security headers, IP rate limiting, honeypot spam filtering, duplicate submission protection, and direct Gmail SMTP delivery to `farhatirshat4347855@gmail.com`.

## Running Locally

### 1. Configure Gmail Delivery (Backend API)

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and set your Google App Password:

```env
PORT=5050
GMAIL_USER=farhatirshat4347855@gmail.com
GMAIL_APP_PASSWORD=your_16_char_gmail_app_password
CONTACT_RECIPIENT=farhatirshat4347855@gmail.com
ALLOWED_ORIGIN=http://localhost:3000,https://farhatbangash75.github.io
```

Start the backend API:

```bash
npm start
```

### 2. Run the Frontend

In the `PortFolio` directory:

```bash
npm install
npm start
```

The React dev server proxies `/api/contact` requests to `http://localhost:5050`.

### Optional Static Hosting Fallback (EmailJS)

If deploying purely as a static site (such as GitHub Pages) without a hosted Node.js backend, copy `.env.example` to `.env` in the `PortFolio` directory and configure `REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID`, and `REACT_APP_EMAILJS_PUBLIC_KEY`. Never place Gmail passwords or private API secrets in frontend environment variables.

## Verification Commands

- Backend API checks: `cd server && node verifyApi.js`
- Frontend tests: `npm test -- --watchAll=false`
- Production build: `npm run build`
