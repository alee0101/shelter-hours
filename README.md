# Shelter Hours website

Plain HTML, CSS and JavaScript. Nothing to install and no build step.

- `index.html`: all the page content
- `style.css`: colors, fonts, layout and animation
- `main.js`: the door sign, the step timeline, the questions accordion and the contact form
- `assets/img/og.jpg`: the image shown when the link is shared

## Where messages go
- **Contact form:** it doesn't send anything by itself. Pressing "Send message" opens the visitor's email app with a message to anthonyjlee0511@gmail.com already filled in.
- **Volunteer buttons:** these open an email to the same address until the Google Form exists. To switch them to the form, paste its link into `VOLUNTEER_FORM_URL` at the top of `main.js`.
- **"Bring it to your shelter" button:** opens an email to the same address.

## Placeholders to confirm
- Volunteer Google Form link (see above)
- "No cost to shelters or residents" is assumed, not yet confirmed

## Preview
Serve over HTTP from inside this folder, for example `python3 -m http.server 4173`, then open http://localhost:4173.
