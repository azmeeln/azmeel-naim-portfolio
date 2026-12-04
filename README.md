# Azmeel Naim — Personal Portfolio

A responsive personal portfolio built with **React + Vite**. The visual direction is a dark, technology-led interface with electric-blue accents, white typography, soft shadows, floating navigation, subtle motion and a dark/light theme switch.

The site is designed to deploy as a static site on **Netlify** and to be maintained from a GitHub repository. Most portfolio content lives in one data file, so routine updates do not require editing the React components.

---

## 1. Quick start

### Requirements

- Node.js 18+ (Node.js 20 or 22 recommended)
- npm
- Git (for GitHub deployment)

### Run locally

```bash
npm install
npm run dev
```

Vite prints a local development URL, usually `http://localhost:5173`.

### Create a production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`. Do not edit `dist/` directly. It is rebuilt from `src/` and `public/`.

---

## 2. Where to edit things

### Main content file: `src/data/portfolio.js`

This is the main place to update your portfolio information. It exports the data used by the site:

| Export | What it controls | Examples |
|---|---|---|
| `profile` | Name, headline, location, bio and contact links | Email, GitHub, LinkedIn, Instagram |
| `stats` | The four small number cards below the hero | Degree CGPA, diploma CGPA, certificates |
| `skillGroups` | Skills section | AI/ML, programming, analytics, systems/networking |
| `projects` | Project cards and their detail popups | MunGPT, disease classification, capstone, MyKV |
| `experience` | Work history timeline | Globe Tech Services, HeiTech Padu, Tealive |
| `education` | Academic timeline | UMK degree and vocational diploma |
| `activities` | International, leadership and sports highlights | Japan GPBL, IRATA SEARAC, PESKO, futsal |
| `achievements` | Achievement cards | CGPA, Top Coders, futsal placements, Japan GPBL |
| `certificates` | Certificate thumbnails, previews and links | IBM SkillsBuild, Shibaura GPBL |
| `gallery` | Photo gallery cards | Japan, SEARAC, PESKO, futsal and events |

**Recommended update process:** edit the relevant data in `portfolio.js`, save the file and check the page in your local browser. Keep the existing object fields unless you also update the component that reads them.

### Profile photograph and gallery images: `public/assets/images/`

| File | Used for |
|---|---|
| `azmeel-profile.jpg` | Homepage portrait and public resume photo |
| `futsal-team.jpg` | Futsal activity and gallery |
| `konvensyen-belia-selangor.jpg` | Event gallery |
| `japan-gpbl-gallery.jpg` | Japan GPBL highlight |
| `searac-event-gallery-1.jpg` | SEARAC event gallery |
| `searac-event-gallery-2.jpg` | SEARAC group/event gallery |
| `searac-event-operations.jpg` | Globe Tech / SEARAC work samples |
| `searac-design-workshop.jpg` | Event design work |
| `searac-design-materials.jpg` | SEARAC design samples |
| `pesko-event-gallery-1.jpg` | PESKO / media crew gallery |
| `pesko-event-gallery-2.jpg` | PESKO / media crew gallery |
| `munggpt-fyp-poster.jpg` | MunGPT project card and preview |

To replace a photo, keep the same filename and overwrite it with your new optimised image. Alternatively, add a new image in this folder and update its path in `src/data/portfolio.js`.

**Image tips:** use JPG or WebP for photographs; use PNG for logos or transparent graphics. For the hero portrait, a vertical image around 900–1400 px high works well. For gallery cards, landscape images around 1400 px wide are a good starting point. Avoid uploading huge originals when a smaller web copy will do.

### Certificates: `public/assets/certificates/`

This folder contains the certificate preview images and the matching PDFs. The seven current entries are listed in the `certificates` array in `src/data/portfolio.js`. This includes the PERMISWA appointment letter image, five IBM SkillsBuild course certificates and the Shibaura GPBL completion certificate.

To add a certificate:

1. Add a preview image to `public/assets/certificates/`.
2. Add the original certificate PDF to the same folder (recommended).
3. Add a new object to the `certificates` array with `title`, `issuer`, `date`, `image`, `pdf` and, where available, `verify`.
4. Use a relative public path such as `/assets/certificates/new-course.jpg`.

Example:

```js
{
  title: 'Course or Certificate Name',
  issuer: 'Issuing Organisation',
  date: 'DD Month YYYY',
  image: '/assets/certificates/new-course.jpg',
  pdf: '/assets/certificates/new-course.pdf',
  verify: 'https://example.com/verification',
}
```

Only add a verification URL if the issuer provides a real verification page.

### Documents and downloadable files: `public/assets/documents/`

| File | Purpose |
|---|---|
| `Azmeel-Naim-Public-Resume.pdf` | Public-safe resume shown in the resume viewer and download button |
| `MunGPT-FYP-Poster.pdf` | FYP poster linked from the MunGPT project |
| `MunGPT-Project-Summary.pdf` | Project summary linked from the MunGPT project |
| `Shibaura-GPBL-Certificate.pdf` | Japan GPBL completion certificate |

The IBM SkillsBuild certificate PDFs are stored beside their preview images in `public/assets/certificates/`.

To update a document, replace the relevant file while keeping its current filename, or change the link in `src/data/portfolio.js` / `src/App.jsx` if the filename changes.

### Theme colours and layout: `src/styles.css`

The theme is controlled by CSS variables near the top of the file:

- `--bg`: page background
- `--panel`: card and popup surface
- `--text`: main text colour
- `--muted`: secondary text
- `--blue`: main electric-blue accent
- `--blue-2`: lighter blue accent
- `--line`: border colour
- `--shadow`: larger popup and modal shadow

The light theme is defined under `:root[data-theme='light']`. Change the matching variables there too, otherwise the theme switch may lose contrast.

Use the media-query blocks at the bottom of `styles.css` for responsive layout changes. The custom cursor is automatically hidden on touch devices and smaller screens.

### React components and behaviour: `src/App.jsx`

Edit this file only when you need to change how a section works or looks structurally. It controls:

- Floating navigation and mobile menu
- Theme toggle
- Scroll progress and active navigation state
- Project detail popups
- Certificate preview popup and Credly links
- Resume PDF viewer and download button
- Gallery image viewer
- Contact form mailto behaviour
- Back-to-top control

`src/main.jsx` is the React entry point. `index.html` contains the page title, description, font imports and favicon.

---

## 3. Current portfolio sections

1. Home / hero
2. About
3. Technical skills
4. Projects
5. Work experience
6. Education and milestones
7. Certificates
8. Photo gallery
9. Contact

The content is intentionally editable and should be updated whenever a project, qualification, award, role or certificate changes.

---

## 4. Resume and privacy notes

The uploaded source resume contained a residential address, phone number and a referee contact. The website uses a **public-safe derivative** at `public/assets/documents/Azmeel-Naim-Public-Resume.pdf`; those personal details were removed. The original uploaded resume was not modified.

The uploaded academic transcript is intentionally **not** in the public assets because it includes personal identifiers. The website displays the latest confirmed degree CGPA (3.46) without publishing the transcript.

Before replacing the public resume or adding any document, check it for:

- Home address, personal ID or matriculation numbers
- Personal phone number (unless you deliberately want it public)
- Referees' personal contact details
- Private signatures or information belonging to other people
- Outdated CGPA or other details that conflict with current records

Do not put API keys, passwords, private documents or `.env` files in this repository. A public GitHub repository and its Netlify deployment are publicly accessible.

---

## 5. Contact form behaviour

The contact form currently uses a `mailto:` link to prepare an email to `azmeellnaim@gmail.com`. It does **not** submit to a database or email service, and it does not require environment variables or a backend. The visitor's email application must be configured for the form to work smoothly.

If you later want a true hosted form, connect Netlify Forms or another form service and update the submit handler in `src/App.jsx`.

---

## 6. Publish to GitHub

Create an empty repository on GitHub, then run these commands from this folder:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/azmeeln/REPOSITORY-NAME.git
git push -u origin main
```

Replace `REPOSITORY-NAME` with the repository name you create. Do not commit `node_modules/` or `dist/`; both are ignored or generated.

---

## 7. Deploy to Netlify

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Connect GitHub and select this repository.
3. Set the build command to `npm run build`.
4. Set the publish directory to `dist`.
5. Deploy.

The repository already includes `public/_redirects` for Netlify's fallback routing. No environment variables are required for the current version.

Every push to the connected branch will trigger a new deployment after the initial setup.

---

## 8. Final checks before publishing

- [ ] Confirm all dates, titles and awards are current.
- [ ] Check the public resume PDF and its redactions.
- [ ] Add a current Instagram link if you want it displayed (otherwise it stays hidden).
- [ ] Add screenshots and further details for the Child Care Management System.
- [ ] Add the diploma award certificate and other supporting certificates when available.
- [ ] Add any new photos to `public/assets/images/` and reference them in `portfolio.js`.
- [ ] Run `npm run build` and check the production preview.
- [ ] Open the deployed website on both desktop and mobile.

---

**Built for Azmeel Naim Bin Shahrul Nezam.**
