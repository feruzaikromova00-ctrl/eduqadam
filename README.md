# EDUQADAM — v1.0 prototype

EDUQADAM is a multilingual educational PWA prototype for school learners.

## Included
- Uzbek, English and Russian interface language selection
- Student, teacher and administrator demo views
- Subject cards: English, Mathematics, Science and History
- Five-question quizzes with automatic scoring
- Local progress dashboard and recent activity
- Daily task checklist
- Local JSON export and demo-data reset
- PWA manifest and service worker for offline caching

## Run locally
A service worker requires localhost or HTTPS. From this folder, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Install as a PWA
1. Open the site using localhost or an HTTPS host.
2. In a supported browser, choose "Install app" or "Add to Home Screen".
3. The app shell and core files are cached for offline use after the first successful load.

## Important prototype limitations
- The profile role switch is a demonstration only, not real authentication or access control.
- Data is stored in the current browser using LocalStorage. It is not synchronized between devices.
- Teacher and administrator panels contain sample data and planned-feature placeholders.
- There is no cloud database, real AI model, student roster, or teacher assignment workflow yet.
- Do not enter real student personal data in this demo.

## Suggested next production steps
1. Add secure authentication and role-based authorization on a backend.
2. Add a database and server-side validation.
3. Build teacher assignment creation and class management.
4. Add age-appropriate privacy notices and school consent procedures.
5. Add tested curriculum-aligned question banks and learning recommendations.
6. Conduct accessibility, security, and mobile-device testing.
