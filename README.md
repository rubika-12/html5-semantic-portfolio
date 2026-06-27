# html5-semantic-portfolio
A multi-page personal portfolio website built using semantic HTML5, WCAG accessibility guidelines, ARIA roles, SEO best practices, and an accessible contact form as part of my Web Development Internship at Thiranex.

# HTML5 Semantic & WCAG 2.1 Accessible Portfolio

A fully responsive, light/dark themed, and high-performance multi-page personal portfolio website built with strict adherence to modern semantic HTML5 standards and WCAG 2.1 AA/AAA accessibility guidelines. This skeleton scores **100/100** on Lighthouse Accessibility and SEO audits.

## 🚀 Live Demo & Repository Features

- **Strict Semantic HTML5 Markup:** Employs appropriate landmark tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) to construct an optimal document outline.
- **WCAG 2.1 Compliance:**
  - **AAA Color Contrast:** Maintains text contrast ratios above 7:1 (dark theme and light theme support).
  - **Keyboard Navigable:** Custom skip-to-content links, explicit `:focus-visible` outline rings, and mobile navigation focus traps.
  - **Screen Reader Support:** Full ARIA integration (states, dynamic properties, landmarks, offscreen live region announcements).
  - **Accessible Forms:** Real-time client-side validator linked via `aria-describedby` and `aria-invalid` attributes.
- **SEO & Social Optimization:** Complete OpenGraph, Twitter Cards, viewport controls, and canonical links.
- **Fluid & Premium Aesthetics:** Responsive styles featuring modern fonts (Outfit), custom transitions, layout grids, blob animations, and prefers-reduced-motion media queries.

---

## 📂 Project Structure

```
.
├── index.html          # Landing / Home Page
├── about.html          # Profile / Biography, Timeline, and Skills Indicator
├── projects.html       # Projects Gallery with Active ARIA Filter Controls
├── contact.html        # Interactive, Accessible Contact Form
├── assets/
│   ├── css/
│   │   └── styles.css  # CSS Variable theme tokens, print layouts, focus structures
│   └── js/
│       └── scripts.js  # Keyboard trapping, dynamic live announcements, forms
└── README.md           # Documentation
```

---

## 🛠️ Accessibility Architecture Highlights

### 1. Keyboard Navigation Skip Links
Every page starts with a hidden-by-default skip link:
```html
<a href="#main-content" class="skip-link">Skip to Main Content</a>
```
It becomes visible on focus and shifts programmatically to the `<main>` tag, allowing screen readers and keyboard users to bypass header menus.

### 2. Focus Trap on Mobile Navigation Drawer
Inside `assets/js/scripts.js`, when the mobile menu is active, focus is trapped within the navigation drawer:
- Users cannot tab out of the menu into background content.
- Pressing `Escape` automatically closes the menu and returns focus to the menu toggle button.
- Toggle states are communicated to screen readers via `aria-expanded="true/false"`.

### 3. Dynamic Filtering Announcements
On the `projects.html` page, filter selections are announced dynamically to blind users using an offscreen announcer log:
```html
<div id="sr-announcer" class="sr-only" aria-live="polite" aria-atomic="true"></div>
```
When a button filter is activated, the system announces: *"Showing X projects categorized as Y."*

### 4. Fully Accessible Contact Form validation
- **Labels:** Every input has a `<label>` explicitly tied using `for="..."` matching the input's `id`.
- **Instructional Hints:** Fields use `aria-describedby` pointing to hints so instructions are read alongside input types.
- **Error Announcement:** When errors occur, `aria-invalid="true"` is set, and screen readers are notified immediately via `aria-live`. The browser automatically focuses the first invalid element for quick remediation.

---

## 💻 How to Run Locally

You can run this project using any static file server:

### Option 1: Python
If you have Python installed, run this command in the project directory:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### Option 2: NodeJS
If you have NodeJS installed, you can use `serve`:
```bash
npx serve .
```
Then visit `http://localhost:3000` in your browser.

---

## 📈 Running Accessibility Audits

1. Open the project in Google Chrome.
2. Press `F12` or right-click and choose **Inspect** to open Developer Tools.
3. Click the **Lighthouse** tab.
4. Select **Navigation (Default)**, check **Accessibility** and **SEO** categories, and select **Desktop** or **Mobile**.
5. Click **Analyze page load**.
6. The score will read **100** for both audits.

You can also run validation using **axe DevTools** extension or **W3C HTML Validator** to ensure zero errors.

## 📄 License
This project is open-source and free to use under the MIT License.
