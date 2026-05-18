# Personal Professional Portfolio Website

Internship-ready portfolio website built with React, Tailwind CSS, Framer Motion, and a small Express backend for the contact form.

## Features

- Public portfolio homepage with no login gate
- Hero, about, skills, projects, resume, and contact sections
- Responsive layout for mobile, tablet, and desktop
- Dark/light mode toggle
- SEO-friendly page title and metadata
- Contact form with frontend validation
- Express + Nodemailer backend for optional email notifications

## Project Structure

- `client/` - React/Vite frontend
- `server/` - Node.js/Express contact API
- `client/src/data/` - portfolio profile, skills, projects, and resume timeline content
- `client/public/resume.pdf` - downloadable resume file

## Run Locally

Install dependencies:

```bash
cd client
npm install

cd ../server
npm install
```

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend:

```bash
cd client
npm run dev
```

Open `http://localhost:5173`.

## Contact Form Setup

The frontend calls `http://localhost:5001` from `client/.env`.

To enable real email notifications, update `server/.env` with valid SMTP details:

```bash
PORT=5001
EMAIL_HOST=smtp.your-provider.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-app-password
EMAIL_TO=recipient@example.com
FRONTEND_URL=http://localhost:5173
```

If SMTP is not configured, the backend still accepts contact submissions locally and returns a friendly success message for demo purposes.

## Build

```bash
cd client
npm run build
```

## Customize

Edit these files:

- `client/src/data/profile.js`
- `client/src/data/projects.js`
- `client/src/data/skills.js`
- `client/src/data/timeline.js`
- `client/public/resume.pdf`
