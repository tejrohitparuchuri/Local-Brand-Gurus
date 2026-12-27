# Local Brand Gurus (LBG)

**Live Demo:** [https://fir-guru-lbg.web.app/](https://fir-guru-lbg.web.app/)

Pure HTML, CSS, and vanilla JavaScript agency & client portal with three interconnected role-based dashboards (**Client**, **Team**, and **Admin & Operations**), backed by `localStorage` and real-time Cloud Firestore sync.

## Preset Login Accounts (Password: `123456`)

- **Admin (Neeraj):** `admin@lbg.com`
- **Team (`e1`–`e15`):** `e1@lbg.com` – `e15@lbg.com`
  - `e1`–`e5`: On Set (Camera / DOP — attendance marked by client only)
  - `e6`–`e10`: Editors (Office)
  - `e11`–`e15`: Script Writers / Schedulers (Hybrid — includes Notepad)
- **Clients (`c1`–`c7`):** `c1@lbg.com` – `c7@lbg.com`

## Files

- `index.html` — App shell & real-time storage sync code
- `styles.css` — White & Starbucks Green theme, responsive layouts, and animations
- `app.js` — All portal logic, state management, calendar mapping, chat, and permissions
- `cameras/` — SVG camera outlines
- `svgs/clap.svg` — Animated clapperboard loading indicator
