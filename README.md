# Trackly

Trackly is a responsive, browser-only job application and hiring dashboard. Candidates can submit applications and follow their status, while recruiters can review pending applications, approve them with follow-up and interview schedules, or reject them.

The project is built with HTML, CSS, and vanilla JavaScript. It does not require a backend, package installation, or database setup.

## Features

### Candidate workspace

- Create a local demo account or sign in as a candidate.
- Add applications with a company name, job title, and application date.
- Submit applications for recruiter review.
- View application status and scheduled follow-up or interview dates.
- Delete rejected applications.
- View interviews and scheduled events in the Upcoming section.

### Recruiter workspace

- Create a local demo account or sign in as a recruiter.
- Review applications submitted by candidates.
- Approve applications and add:
  - A follow-up date
  - An interview date
  - An interview time
- Reject applications.
- View pending reviews, scheduled activity, and workspace summaries.

### Shared experience

- Separate candidate and recruiter dashboard views.
- Responsive desktop, tablet, and mobile layouts.
- Hash-based dashboard navigation for Overview, Applications/Candidates, and Upcoming.
- Automatic removal of past follow-up and interview dates.
- Cross-tab updates through the browser `storage` event.
- Accessible form labels, status messages, keyboard focus styles, dialogs, and reduced-motion support.
- Browser-based button color inspector with per-button color overrides saved locally.
- User-selectable dark and light themes shared across the landing page and dashboard.

Use the fixed theme toggle in the lower-left corner to switch between dark and light mode. The selection is saved in the current browser and applies to both pages.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Landing page, candidate/recruiter account forms, and local demo authentication |
| `dashboard.html` | Candidate and recruiter dashboard |
| `style.css` | Landing page styles |
| `dashboard1.css` | Dashboard styles |
| `button-color-inspector.js` | Shared inspect-mode button color editor |
| `button-color-inspector.css` | Shared inspect-mode controls and selection styles |
| `theme-toggle.js` | Shared dark/light theme toggle |
| `theme.css` | Theme colors and toggle styles |
| `trackly-logo.png` | PNG Trackly logo asset |
| `trackly-logo.jpg` | JPG Trackly logo asset |

## Run locally

Trackly can be opened directly, but a local web server is recommended because authentication uses the Web Crypto API.

From the project directory:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/index.html
```

Alternatively, use a VS Code Live Server extension or another static file server.

## Demo usage

1. Open `index.html`.
2. Use the Candidate or Recruiter section.
3. Choose **Create a candidate account** or **Request a recruiter account**.
4. Enter an email and a password containing exactly eight characters.
5. Confirm the password when creating an account.
6. The dashboard opens in a separate browser tab.
7. Choose **Inspect buttons**, select a button, and use the color picker to change its background color. Colors are saved in the current browser.

Use the **Sign out** button to end the current local session. The saved demo account remains in the browser unless browser storage is cleared.

This is a demonstration environment, not a production authentication system. Browser storage is local to each browser profile and origin.

## Application workflow

```text
Candidate submits application
        |
        v
Pending review
        |
        +--> Recruiter rejects --> Rejected
        |
        +--> Recruiter approves and schedules
                              |
                              v
                           Approved
                              |
                              +--> Upcoming follow-up
                              +--> Upcoming interview
```

Approved schedules can be viewed on the dashboard. Past follow-up and interview dates are removed automatically.

## Browser storage

Trackly uses browser storage for demo data:

| Key | Data |
| --- | --- |
| `trackly.demo.account.v1:<role>:<email>` | Local account salt and PBKDF2 password verifier |
| `trackly.demo.session.v1` | Current role and email |
| `tracklyApplications` | Submitted applications and schedules |
| `trackly.theme.v1` | Theme preference |
| `trackly-resumes` (IndexedDB) | Uploaded PDF resumes |

Accounts are namespaced by role and normalized email address. Password verifiers are generated with PBKDF2-SHA-256 and 150,000 iterations. Password values are not stored directly.

On the next visit after this update, Trackly automatically removes previously saved Trackly accounts, sessions, applications, preferences, and uploaded resumes from this browser. The cleanup must complete before sign-in or dashboard data is loaded. If another Trackly tab is using the resume database, close it and reload to finish cleanup. New demo accounts and application data may be saved afterward.

Do not enter real passwords or sensitive information. This cleanup only applies to the current browser profile and origin; it cannot delete data from another browser or device.

## Technology

- Semantic HTML5
- CSS Grid and Flexbox
- Responsive media queries
- Vanilla JavaScript
- Browser `localStorage`
- Web Crypto API
- Native `<dialog>` element
- Hash-based client-side navigation

No external libraries or runtime dependencies are used.

## Known limitations

- Data is not synchronized with a server or database.
- Candidate and recruiter accounts only interact within the same browser and origin.
- Anyone with access to the browser profile can inspect or modify local demo data.
- Opening a dashboard in another browser or device will not share accounts or applications.
- PBKDF2 password handling improves the demo, but it is not a substitute for server-side authentication.

## New features

- Candidates can upload their resume in PDF format.
- Changed color palette to #F5F7FA #D9E2EC #2F6FB5 #1B3A5C #F2A541 
- Added Light/Dark theme as per user's desire.