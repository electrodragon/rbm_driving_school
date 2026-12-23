# RBM Driving School Website

A clean, responsive single-page website for **RBM Driving School** — a manual driving school based in Manchester, UK.

The site is built as a lightweight static project (no build step required) and is ready to deploy on GitHub Pages or any static hosting provider.

## Live Website

- https://rbmdrivingschool.co.uk

## Overview

This landing page presents RBM Driving School's services and makes it easy for learners to get in touch. It includes:

- Hero section with clear call-to-action (call / WhatsApp / booking form)
- About section
- Services (manual lessons, nervous learners, intensive courses, motorway lessons, refresher lessons, Pass Plus & test prep)
- Areas covered across Greater Manchester
- Test centres covered
- Pass gallery
- Testimonials
- Pricing
- FAQs
- Contact section with a WhatsApp callback form
- Structured data (JSON-LD) for local SEO

## Tech Stack

- **HTML5** — semantic markup
- **Tailwind CSS (CDN)** — utility-first styling
- **Custom CSS** — small project-specific styles (`assets/css/styles.css`)
- **Vanilla JavaScript** — navigation, scroll reveal, and WhatsApp form handoff (`assets/js/main.js`)
- **Google Fonts** — Inter & Space Grotesk

## Project Structure

```text
.
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── main.js
    └── images/
        ├── hero.jpg
        ├── instructor.jpg
        ├── logo.png
        ├── pass1.jpg
        ├── pass2.jpg
        ├── pass3.jpg
        └── pass4.jpg
```

## Getting Started

No installation or build tools are needed.

1. Clone the repository:
   ```bash
   git clone git@github.com:electrodragon/rbm_driving_school.git
   cd rbm_driving_school
   ```
2. Open `index.html` in your browser, or run a local static server:

   ```bash
   # Python
   python3 -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

## Customization

- **Content:** edit the copy directly in `index.html`.
- **Styles:** update custom styles in `assets/css/styles.css`.
- **Behaviour / Tailwind config:** update `assets/js/main.js`.
- **Images:** replace files in `assets/images/` (keep filenames or update the references in `index.html`).
- **Contact number / WhatsApp:** search for `07549500333` and `447549500333` in `index.html` and `assets/js/main.js` and replace them.
- **Social links:** update the Instagram, TikTok, and Facebook URLs in `index.html`.

## Deployment (GitHub Pages)

1. Push the repository to GitHub.
2. In the repository settings, go to **Settings → Pages**.
3. Under **Build and deployment**, select:
   - **Source:** Deploy from a branch
   - **Branch:** `main` (or your default branch) / `/ (root)`
4. Save. Your site will be published at the GitHub Pages URL.

If you use a custom domain, configure it in the Pages settings and add your DNS records.

## Contact

**RBM Driving School**  
Manchester, UK  
Phone / WhatsApp: [07549 500 333](tel:07549500333)  
Website: [rbmdrivingschool.co.uk](https://rbmdrivingschool.co.uk)  
Instagram: [@RBMDrivingSchool](https://instagram.com/RBMDrivingSchool)

## License

This project is proprietary to RBM Driving School. All content, branding, and images are owned by RBM Driving School unless otherwise stated.
