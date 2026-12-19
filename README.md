# Vybora — Viral Entertainment Landing Page

A responsive static website built with HTML, CSS, and vanilla JavaScript.

## Files
- `index.html` — home page and interactive quiz/riddle
- `style.css` — responsive visual design
- `script.js` — mobile navigation and interactions
- `pages/about.html` — about page
- `pages/contact.html` — contact page
- `pages/privacy.html` — starter privacy notice

## Run locally
Open `index.html` in a browser. For best results, use a local static server or preview through your editor.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload all files, preserving the folder structure.
2. In Cloudflare, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository.
4. Choose **None** as the framework preset.
5. Set the build command to `exit 0` and build output directory to `/`.
6. Deploy.

## Before publishing
- Replace `YOUR-EMAIL@example.com` in `pages/contact.html` and `pages/privacy.html`.
- Review and update the privacy notice to reflect actual analytics, cookies, advertising partners, and applicable legal requirements.
- Verify every factual claim and source link.
- Add your own licensed images if you replace the CSS illustrations.
- Do not add an Adsterra Smartlink until the site content and navigation have been tested and the ad placement is clearly disclosed and non-deceptive.
- Check the current GitHub and Cloudflare terms before using any connected service; this project is intended to be deployed on Cloudflare Pages.

## Ad placement
No ad code or Smartlink is included in this starter version. This is intentional: first validate the user experience and content, then add a clearly labeled advertising destination in compliance with the ad network's current policies.
