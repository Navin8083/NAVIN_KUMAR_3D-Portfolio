<<<<<<< HEAD
# Navin Kumar - Futuristic 3D Software Engineer Portfolio

> **"Engineering Ideas Into Intelligent Experiences."**

A premium, futuristic, highly interactive 3D personal developer portfolio website designed for **Navin Kumar** (Software Engineer & Full Stack Developer). Built using **React, Vite, Three.js, React Three Fiber, Framer Motion, and Tailwind CSS**, featuring an interactive 3D Holographic Portrait stage (`HoloProfile3D.jsx` + `HeroHoloStage.jsx`) and a fully functional EmailJS contact portal connected to `navindubey894@gmail.com`.

---

## 🌟 Key Highlights & Features

- **Interactive 3D Holographic Portrait Showcase (`HoloProfile3D.jsx` + `HeroHoloStage.jsx`)**:
  - Real-time Three.js WebGL counter-rotating orbital gyroscope rings and geometric tech nodes behind Navin's portrait.
  - Mouse and touch-responsive 3D parallax tilt (`rotateX` / `rotateY`) with layered `translateZ` HUD depth tags and dynamic specular glare.
  - Interactive 180-degree 3D card flip toggle between the Cinematic Suit Portrait and Studio Headshot.
- **Atmospheric 3D Background (`ParticleBackground.jsx`)**:
  - Three.js particle galaxy with responsive particle density across mobile, tablet, and desktop.
- **Glassmorphism Navigation Bar (`Navbar.jsx`)**:
  - Sticky glassmorphism header with active section spy indicator (`useScrollSpy`).
  - Custom geometric **NK** monogram logo.
  - Responsive mobile & tablet drawer menu.
- **Modular Sections**:
  - **Hero Section**: Headline, tagline, direct CV download (`Navin_Kumar_CV.pdf`), quick social links, and the 3D Interactive Portrait stage.
  - **About ("Beyond The Code")**: Three interactive glassmorphism cards across Software Engineering, AI, and Coding & Robotics.
  - **Skills Ecosystem**: Grouped into 6 categories (Programming Languages, Backend Development, Frontend Development, Databases, AI & Robotics, Development Tools) with 3D hover rotation and interactive architecture modals.
  - **Projects Showcase**: In-depth cards for **Smart Authentication & Alarm System**, **Smart Campus Surveillance & Guidance System**, and **School Full Stack Management & Fee Portal**, with interactive modal dialogs covering problem statements, solutions, system architecture flows, and verifiable tech stacks.
  - **Professional Journey**: 3D timeline highlighting Navin's tenure as **Graduate Engineer Trainee (GET) — Coding & Robotics Master Trainer at Infinity Learn**.
  - **Academic Foundation**: Highlighting Navin's B.Tech in CSE from **Centurion University of Technology and Management** (CGPA: 8.94/10), Class XII (BSEB Board, 2021, 75%), and Class X (BSEB Board, 2019, 80%).
  - **Interests ("Beyond Professional Life")**: Cards detailing passion for intelligent systems, IoT, robotics, and lifelong learning.
  - **Contact Portal**: Working contact form with EmailJS integration, input validation, honeypot anti-spam protection, loading states, and celebratory confetti.
  - **Futuristic Footer**: Dynamic copyright year, quick links, and back-to-top button.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations & Effects**: Framer Motion, Canvas Confetti
- **Icons**: Lucide React
- **Email Delivery**: `@emailjs/browser` (Browser SDK)

---

## 📁 Project Structure

```
3d_portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── images/
│   │   ├── navin-cinematic.jpg
│   │   └── navin-portrait.jpg
│   └── resume/
│       └── Navin_Kumar_CV.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── HoloProfile3D.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── CustomCursor.jsx
│   ├── three/
│   │   ├── HeroHoloStage.jsx
│   │   └── ParticleBackground.jsx
│   ├── data/
│   │   ├── skills.js
│   │   ├── projects.js
│   │   └── experience.js
│   ├── hooks/
│   │   └── useScrollSpy.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 Step-by-Step EmailJS Setup Instructions

The contact form is configured to send emails directly to **`navindubey894@gmail.com`** using the official `@emailjs/browser` SDK.

### 1. Create an EmailJS Account
1. Visit [https://www.emailjs.com/](https://www.emailjs.com/) and create a free account.

### 2. Add Email Service
1. In the EmailJS dashboard, click on **Email Services** -> **Add New Service**.
2. Select **Gmail** (connect with your email: `navindubey894@gmail.com`).
3. Note your **Service ID** (e.g., `service_abc123`).

### 3. Create an Email Template
1. Go to **Email Templates** -> **Create New Template**.
2. In the template editor, configure:
   - **To Email**: `navindubey894@gmail.com`
   - **Subject**: `{{subject}} - Portfolio Inquiry from {{from_name}}`
   - **Body**:
     ```html
     <h3>New Message from Navin Kumar's 3D Portfolio</h3>
     <p><strong>From:</strong> {{from_name}} ({{from_email}})</p>
     <p><strong>Subject:</strong> {{subject}}</p>
     <p><strong>Submission Date:</strong> {{submission_date}}</p>
     <hr/>
     <p><strong>Message:</strong></p>
     <p>{{message}}</p>
     ```
   - **Reply-To**: `{{reply_to}}`
3. Save the template and copy your **Template ID** (e.g., `template_xyz789`).

### 4. Get Public Key
1. In EmailJS, go to **Account** (or **API Keys**).
2. Copy your **Public Key** (e.g., `pub_key_12345`).

### 5. Configure `.env`
Create a `.env` file in the root directory (copy from `.env.example`):
```env
VITE_EMAILJS_SERVICE_ID=your_actual_service_id
VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id
VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key

VITE_LINKEDIN_URL=https://www.linkedin.com/in/navin-kumar-8a8a032a5/
VITE_GITHUB_URL=https://github.com/Navin8083
VITE_PORTFOLIO_EMAIL=navindubey894@gmail.com
```

---

## 💻 Local Development Instructions

To run the project locally on your machine:

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start development server**:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to `http://localhost:3000`.

---

## 📦 Production Build & Deployment

To compile the production build:
```bash
npm run build
```
The optimized bundle will be generated in the `dist/` directory, ready to deploy to **Vercel, Netlify, Cloudflare Pages, or GitHub Pages**.

=======
# NAVIN_KUMAR_3D-Portfolio
>>>>>>> d4ef28b8e37c3125c0426743d588bf0f9bff55fb
