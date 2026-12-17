

# Cyber Academy

A small cybersecurity learning website built with HTML, CSS, and vanilla JavaScript. It contains course notes and interactive knowledge checks for beginner topics.

## Run locally

Open `index.html` in a browser, or open the project folder in VS Code and use the Live Server extension. No build step or package installation is required.

Some pages load Tailwind CSS from jsDelivr, so those utility styles require an internet connection. The site's main design is in `styles.css`.

## Courses

- [Ethical Hacking](ethical-hacking.html): authorization, scope, responsible testing, and reporting.
- [Network Security](network-security.html): protocols, firewalls, segmentation, and layered defenses.
- [Cryptography](cryptography.html): encryption, keys, hashes, and digital signatures.
- [CTF Challenges](ctf-challenges.html): safe, scoped practice and problem-solving.
- [Linux Fundamentals](linux-fundamentals.html): terminal navigation, files, and permissions.
- [Digital Defense](digital-defense.html): authentication, updates, backups, and phishing awareness.

Each course page includes lesson notes and a four-question quiz. Select an answer for each question and choose **Check answers** to see feedback and your score. Quiz results are calculated in the browser and are not saved.

## Project files

- `index.html` — homepage and course directory.
- `styles.css` — shared layout and visual styles.
- `course.js` — shared quiz scoring and feedback behavior.
- `login.html` and `register.html` — account form demos.
- `*-*.html` — individual course pages.

## Current limitations

Login and registration are front-end demonstrations only. No account data is stored or sent, and there is no authentication server or database. Course completion and quiz scores are not persisted between visits.

Only test security concepts in systems you own or have explicit authorization to assess. CTF exercises should remain within their provided challenge environments.
