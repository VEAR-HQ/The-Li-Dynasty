THE LI DYNASTY — FIRST DRAFT WEBSITE
VISUAL DIRECTION REVISION · 02 NOVEMBER 2026
====================================

CONTENTS
- index.html
- components/*/interactions.js
- components/*/component.css
- js/main.js (page rendering and interaction bootstrap)
- js/siteData.js
- assets/modelling/ (modelling photos, grouped by shoot)
- assets/design/portfolio/ (five design images paired with model photos)
- assets/performance/ (Entertainment and Ballroom portfolio videos, photos and hero media)

OPENING THE WEBSITE
1. Unzip the folder.
2. Open li-dynasty-site/index.html in Chrome, Edge, Firefox or Safari. For Live Server, open the li-dynasty-site folder in VS Code, install the Live Server extension if needed, then right-click index.html and choose “Open with Live Server”.
3. In the Portfolio section, choose Atelier designer to view the looks on the model.
4. An internet connection is needed for Cormorant Garamond and Manrope from Google Fonts, Lenis and the current Unsplash photo references.

IMPORTANT PHOTO NOTE
The visual direction has been revised to match your supplied references: editorial fashion-house layouts, monochrome photography, oversized elegant serif typography, warm ivory surfaces, near-black sections and restrained champagne-metal accents. The five garment images and their model photos are stored in assets/design/portfolio/. Supplied modelling photos are stored under assets/modelling/, grouped by shoot; the Master the Light Portrait Workshop images are in assets/modelling/master-the-light-portrait-workshop/. The Entertainment portfolio includes its supplied videos, halloween-performance.mp4, the pink-stage-portrait photo and the neon-performance photo. The eight supplied Ballroom videos have their own tab in the Portfolio section, separate from Entertainment; all video files are stored under assets/performance/. The Cape Town Jazz Festival photos are grouped together in Modelling. The hero videos are also stored under assets/performance/. Modelling shoots have visible subsection titles and are ordered as Master the Light Portrait Workshop (including At the Office, Black & White and See-Through Dress), Cape Town International Jazz Festival, Sun Met 2026, Collaboration of Designer Claudia and the Tokara Wine Estate, and Red Fits. Each group shows three images initially, with a text-only “View more” control when it has additional images. Other draft sections still use Unsplash photo CDN URLs, so an internet connection is needed to load those images. This is a first-review draft, not the final locally bundled asset handoff.

PHOTO SOURCES / CREDITS (Unsplash)
- DIANA HAUAN — “Performer in elaborate costume on stage” and “A performer on stage with red lighting”: https://unsplash.com/@amelune
- Kenula Abeywickrama — “Model walks down a runway at a fashion show”: https://unsplash.com/@kensvisionx
- Vitaly Gariev — “A fashion designer poses in her workshop”: https://unsplash.com/@vitalygariev
- Lance Reis — “A woman wearing a tiara and a fur coat”: https://unsplash.com/@lancereis
- zai Dan — “A golden ornate dress with a crown on a mannequin”: https://unsplash.com/@danzai_ph
- Ben Iwara — “Woman in elaborate costume with large headdress and red dress”: https://unsplash.com/@1hundredimages

WHAT TO PERSONALISE BEFORE LAUNCH
1. Replace the text wordmark in index.html with the final logo asset.
2. Replace [PERFORMER NAME] with the performer's professional name.
3. Replace remaining sample photo references with approved images of the actual performer, garments and work. The modelling portfolio already includes supplied images grouped by shoot. The highlights currently use editorial references and advance as a scroll-driven stack.
4. Update the sample event array in js/siteData.js. The seven November/December 2026 entries are DEMO EVENTS; venues marked “to be confirmed” are not real bookings.
5. Connect the booking form. Find the `bookingForm` submit listener in components/modals/interactions.js and replace the demo timeout with a POST to Formspree or your own backend. Do not publish the site as accepting enquiries until this is connected.
6. Replace Instagram/TikTok/WhatsApp placeholder links in the footer with the real profile/contact URLs.
7. Manage the Entertainment and Ballroom portfolio video lists in js/siteData.js; video files are stored in assets/performance/.

FUNCTIONALITY IN THIS DRAFT
- Animated loader and live Africa/Johannesburg clock
- Responsive navigation overlay with Escape close
- Hero image reveal on pointer devices; static image on touch/reduced-motion
- Scroll reveal and count-up stats
- GSAP ScrollTrigger-pinned offering sequence with a Lenis-smooth 4-unit timeline, staggered non-overlapping service copy transitions, a responsive 21/12-card image frame sampled across the service and portfolio galleries, and an expanding gold fashion reveal
- Scroll-pinned, tilted highlights with matching side copy that advances on scroll
- Model-worn looks in the Atelier designer portfolio tab
- Portfolio tabs, lightbox, arrow-key navigation and touch swipe
- Monthly calendar, event filter chips and selectable dates
- Booking form validation and demo success state
- Reduced-motion support and responsive layout

NOTES
- No build step is required. Pure HTML, CSS and vanilla JavaScript.
- Add images to a service's `galleryImages` or its matching `portfolio` collection in `js/siteData.js`; the offering carousel samples and deduplicates those collections automatically.
- Cormorant Garamond is used for headings and italic editorial emphasis; Manrope is used for body text, navigation and small labels. These fonts are loaded from Google Fonts. Lenis is an external library, and remaining stock images are external until replaced with local files.
- The booking form currently demonstrates the user journey only. It does not send or store submissions.


VISUAL REVISION NOTES
- Replaced the previous multi-tone navy/greenish palette with a more cohesive near-black, warm ivory, stone and muted champagne palette.
- Reduced decorative gold usage and removed the overly rounded/pill-heavy look from major visual elements.
- Increased editorial typography scale, whitespace and image emphasis.
- Unified typography with Cormorant Garamond headings and italic emphasis, plus Manrope body, navigation and label styles.
- Introduced monochrome photo treatment with subtle colour returning on hover in selected galleries.
- Made service, wardrobe and portfolio presentation more fashion-editorial and less like generic app cards.
- Used the reference images as art-direction inspiration only; they are not embedded as site content.
