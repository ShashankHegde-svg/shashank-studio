# Shashank Hegde · Studio

Three connected views. Editorial introduces Shashank, Midnight presents seven projects and Desk turns individual skills into interactive objects.

The opening can be skipped by scrolling, swiping up, pressing Escape or choosing Skip intro. Replay intro appears in the footer. Both the intro and the site honor reduced motion. The Photography card opens my photo collection on Google Drive.

## Run locally

Open `index.html` in a browser, or serve this directory with `python -m http.server 8000` and visit [localhost](http://localhost:8000). The site uses plain HTML, CSS and JavaScript. It needs no package installation or build step. The fonts and artwork are local. External links and certificate previews need an internet connection.

## Edit

* `index.html` contains the page structure, the hero and the link to the latest resume in Google Drive.
* `portfolio.js` contains the seven projects, GitHub URLs, certificate IDs and the mail settings. `portfolio.css` styles their interactions.
* `studio.js` handles the three views, project samples, skills and contact form.
* `motion.js` controls the colour lens, CRT, pointer response and animated wave. `style.css` and `studio.css` define the layouts.
* `entry.js` and `entry.css` control the opening and transition. The interactive sculpture is rendered in `sculpture.js`.
* `assets/` contains photos, artwork, typefaces and font licenses.

The project examples and illustrations are local. They do not run the linked projects or connect to third-party accounts. Certificate previews open only when someone selects one, with a separate link to the original on Drive.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co/) for delivery to shashankhegde193@gmail.com. There is no mailbox password or private API key in this project. Once you have chosen a final domain, send one message from that hosted form and follow the confirmation link in your inbox. Repeat for the other domain if prompted. Test a second message after activation. The email address and phone number are visible to anyone with access to this site.

## GitHub Pages

The site is built directly from the root of the main branch. Keep the asset directory alongside `index.html` when copying or deploying the site.

## Checks

Review at mobile and desktop widths, navigate with the keyboard and toggle the motion control. Confirm each project link and certificate filter. Check the portrait colour reveal, project list and grid, all three desk objects and the skill descriptions. Form tests can stop at empty-field validation until you are ready to request activation.

