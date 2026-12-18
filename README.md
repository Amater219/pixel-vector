# Cyber Academy

## Project Description

Cyber Academy is a web platform focused on cybersecurity education and learning resources. It provides introductory lessons, practical course summaries, knowledge quizzes, and client-side account form demonstrations.

## Author Information

- Full Name: Анарбеков Абдурафи
- Group: Cybersecurity-25-9

## Technologies Used

- HTML
- CSS
- JavaScript
- Tailwind CSS

## Features

- User Registration
- User Login
- Form Validation
- Responsive Design
- Cybersecurity Learning Resources
- Interactive course quizzes
- Courses for ethical hacking, network security, cryptography, CTF practice, Linux fundamentals, and digital defense

## Installation and Usage

No package installation or build step is required.

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` directly in a browser, or run the folder with the Live Server extension.
4. Use the navigation to open course pages and the registration or login demonstrations.

Tailwind CSS is loaded in the browser from jsDelivr, so utility styles require an internet connection. The shared visual fallback is maintained in `styles.css`.

## Registration

The registration form validates:

- First name and last name
- Email address format
- International-style phone number format
- Password length and confirmation
- Acceptance of the Terms and Conditions

Registration is a front-end demonstration. It does not store or transmit account data because the project has no backend or database.

## Courses

- [Ethical Hacking](ethical-hacking.html) — authorization, scope, responsible testing, and reporting
- [Network Security](network-security.html) — protocols, firewalls, segmentation, and layered defenses
- [Cryptography](cryptography.html) — encryption, keys, hashes, and digital signatures
- [CTF Challenges](ctf-challenges.html) — safe, scoped practice and problem-solving
- [Linux Fundamentals](linux-fundamentals.html) — terminal navigation, files, and permissions
- [Digital Defense](digital-defense.html) — authentication, updates, backups, and phishing awareness

Select an answer for each quiz question and choose **Check answers** to see feedback and your score.

## Project Structure

- `index.html` — homepage and course directory
- `styles.css` — shared layout and visual styles
- `course.js` — shared quiz scoring and feedback behavior
- `login.html` and `register.html` — account form demonstrations
- `*-*.html` — individual course pages

## Deployment

The source repository is published at: https://github.com/Amater219/CYBER-COURSE-PROJECT

No verified Vercel deployment URL is stored in the project configuration. Add the Vercel project URL here after confirming it is published.

## Security Notice

Only test security concepts in systems you own or have explicit authorization to assess. CTF exercises should remain within their provided challenge environments.
