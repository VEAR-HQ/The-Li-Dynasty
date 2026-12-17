# Chat assistant

Floating "Ask the house" button, bottom-right. A scripted assistant (no AI, no external service) with three options:

- **Make an enquiry**: opens the booking form.
- **When is the next show?**: reads the next upcoming date from `schedule` in `js/siteData.js`; with none listed it offers a private booking.
- **What kind of performances?**: describes the offering, with links to the reel and the portfolio.

Edit the wording in `ANSWERS` in `interactions.js`. The button appears once the visitor scrolls past the top of the hero, and hides while the menu is open.
