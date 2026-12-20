# Zebra — Mental Health & Emotional Wellbeing App

[![Live Demo](https://img.shields.io/badge/Live-zebra--mental--health--app.vercel.app-3B5BDB?style=flat-square&logo=vercel&logoColor=white)](https://zebra-mental-health-app.vercel.app)
[![Case Study](https://img.shields.io/badge/Case_Study-Portfolio-1A1917?style=flat-square)](https://euchawin.vercel.app/projects/zebra)
[![Award](https://img.shields.io/badge/Award-2nd%20Place%20ODOS%20Aalto-F59E0B?style=flat-square)](https://euchawin.vercel.app/projects/zebra)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

![Zebra Cover](docs/screenshots/03_dashboard.png)

## Overview

**Zebra** is a mental health and emotional wellbeing application developed as part of a six-week innovation programme at Aalto University. The project was built following a comprehensive human-centered design process that included user interviews, problem definition, ideation, prototyping, testing, and a final presentation.

The application serves as a calm, personal space for users to track their reflections, navigate decisions during stressful moments, and engage with a supportive, AI-moderated community. 

## Features

- **Personal Dashboard**: A calm, inviting space that summarizes your recent mood trends, actionable insights, and wearable device sync data.
- **Diary & Reflections**: Daily reflection tracking with mood logging, an intuitive calendar view, and supportive feedback.
- **Panic & Grounding Support**: Guided breathing exercises and grounding techniques (like the 5-4-3-2-1 method) to manage anxiety and panic attacks.
- **Decision Guide**: A structured "Think It Through" wizard to help evaluate situations, options, and emotional impact when faced with tough choices.
- **Community**: An AI-moderated, anonymous safe space to share experiences, seek advice, and support others across different categories (Study, Relationships, Life).
- **Responsive & Accessible**: Fully responsive, mobile-first design with built-in accessibility features (`aria` labels, reduced motion support, semantic HTML).

## Repository Structure

```text
.
├── docs/                 # Documentation and screenshots
├── legacy/               # Older Android prototype (Flutter/Dart)
└── web/                  # Primary Web Prototype (HTML, CSS, JS)
    ├── assets/           # Images, SVGs, and Favicons
    ├── css/              # Core stylesheets and variables
    ├── js/
    │   ├── core.js           # Core state management and factory functions
    │   ├── data.js           # Shared data structure
    │   ├── app.js            # Entry point
    │   └── screens/          # Component modules for different flows
    └── index.html        # Main HTML skeleton
```

## Design Process

Zebra was born out of a human-centered design approach. Our process was broken down into the following stages:

1. **User Interviews & Empathy:** We conducted in-depth interviews with students and young professionals to understand the core triggers of anxiety and stress.
2. **Problem Definition:** We defined the problem as a lack of immediate, accessible, and non-judgmental support during moments of high stress.
3. **Ideation:** Brainstorming sessions led to the concept of a digital "safe space" combining private reflection with anonymous community support.
4. **Prototyping:** We initially explored a mobile app (Flutter/Android) before pivoting to a highly accessible web-based prototype to reduce the barrier to entry.
5. **Testing & Iteration:** We refined the UI/UX based on usability testing, focusing on a calming aesthetic, simple navigation, and clear mental models.

## Technology Stack

The web prototype is built entirely with **Vanilla Web Technologies** to ensure maximum performance, accessibility, and ease of deployment without complex build steps:

- **HTML5**: Semantic and accessible markup.
- **CSS3**: Custom variables (CSS properties), Flexbox, CSS Grid, and media queries for responsiveness. Dark mode is fully supported.
- **JavaScript (ES6+)**: Custom lightweight DOM manipulation (a minimal virtual DOM-like `h()` function) and state management to drive a Single Page Application (SPA) feel.

## Running Locally

To run the web prototype locally, simply open the `index.html` file in any modern web browser. No local server or build process is strictly required.

```bash
# Clone the repository
git clone https://github.com/your-username/zebra-app.git

# Navigate to the web folder
cd zebra-app/web

# Open in browser (example for macOS)
open index.html
```

Or run a local static server if preferred:
```bash
npx serve web
```

## Screenshots

<div style="display: flex; gap: 10px; overflow-x: auto;">
  <img src="docs/screenshots/01_login.png" width="200" alt="Login Screen">
  <img src="docs/screenshots/02_consent.png" width="200" alt="Consent Screen">
  <img src="docs/screenshots/03_dashboard.png" width="200" alt="Dashboard">
  <img src="docs/screenshots/04_history.png" width="200" alt="History">
  <img src="docs/screenshots/05_community.png" width="200" alt="Community">
  <img src="docs/screenshots/06_profile.png" width="200" alt="Profile">
</div>

---
*Created at Aalto University.*
