/*
 * SITE SETTINGS — fill these in before launch.
 * Everything left blank is hidden on the page rather than shown as a placeholder.
 */
window.siteSettings = {
  // Professional name shown under the quote in The House section, e.g. 'Li'.
  performerName: '',
  // Public contact email. Used for the mailto link and as the enquiry fallback.
  email: 'info.thelidynasty@gmail.com',
  // Where enquiries, reviews and Atelier sign-ups are delivered. FormSubmit (formsubmit.co) forwards
  // each submission to the inbox in the URL. The very first submission sends an activation email to
  // that inbox: click 'Activate Form' in it once, and every submission after that is delivered.
  // While blank, the forms open the visitor's email app with the details pre-filled.
  formEndpoint: 'https://formsubmit.co/ajax/info.thelidynasty@gmail.com',
  // Full profile URLs. Blank links are not shown.
  social: {
    instagram: '',
    tiktok: '',
    whatsapp: '' // e.g. 'https://wa.me/27821234567'
  }
};

window.liDynastyImages = {
  drag: 'assets/performance/neon-performance.jpg',
  highlightStage: 'assets/performance/pink-stage-portrait.jpg',
  highlightEditorial: 'assets/modelling/master-the-light-portrait-workshop/master-the-light-02.jpg',
  highlightRunway: 'assets/modelling/cape-town-jazz-festival/jazz-festival-editorial.jpg',
  highlightCloseUp: 'assets/modelling/black-and-white/black-and-white-01.jpg',
  highlightAtelier: 'assets/design/design-collection-cover.jpeg',
  highlightDetail: 'assets/modelling/claudia-tokara-wine-estate/claudia-tokara-look-03.jpeg',
  saFashionWeekVideo: 'assets/highlights/sa-fashion-week-2026.mp4'
};

window.siteData = {
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Highlights', href: '#wardrobe' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Schedule', href: '#schedule' }
  ],
  hero: {
    eyebrow: '✦ Premium entertainment · Cape Town',
    title: ['THE LI', 'Dynasty'],
    tagline: 'Regal. Polished. Camp.',
    buttonPrimary: 'Book the Dynasty',
    buttonSecondary: 'View work'
  },
  stats: [
    { count: 8, label: 'Years reigning' },
    { count: 250, label: 'Shows hosted' },
    { count: 60, label: 'Atelier looks created' }
  ],
  pillBand: [
    { label: 'Entertainment', href: '#services' },
    { label: 'Model', href: '#services' },
    { label: '→', href: '#wardrobe' },
    { label: 'Atelier designer', href: '#services' }
  ],
  services: [
    {
      number: '01',
      label: 'THE SPOTLIGHT',
      title: 'Entertainment',
      description: 'The Li Dynasty Hostess brings polished hosting to brunches, show nights and private events. In Ballroom, she reigns as the Queen of Runway and Realness, with a signature sex-siren presence.',
      tags: ['Entertainment', 'Hosting', 'Private events'],
      serviceName: 'Entertainment & hosting',
      image: window.liDynastyImages.drag,
      alt: 'Entertainer on stage under theatrical lighting',
      galleryImages: [
        { src: 'assets/performance/pink-stage-portrait.jpg', alt: 'Performer under pink stage lighting' },
        { src: 'assets/performance/pink-studio-performance.jpg', alt: 'Performer in a pink studio setting' },
        { src: 'assets/performance/cape-town-jazz-festival.jpg', alt: 'Live entertainment at the Cape Town International Jazz Festival' },
        { src: 'assets/performance/iridescent-portrait.jpg', alt: 'Iridescent fashion look in a dramatic stage portrait' }
      ]
    },
    {
      number: '02',
      label: 'THE FRAME',
      title: 'Modelling',
      description: 'Editorial, runway and campaign work with a presence that commands the frame and brings a concept to life.',
      tags: ['Editorial', 'Runway', 'Campaigns'],
      serviceName: 'Modelling',
      image: 'assets/modelling/shades-of-red/shades-of-red-01.jpg',
      alt: 'Two models in red looks for the Shades of Red fashion editorial',
      galleryImages: [
        { src: 'assets/modelling/shades-of-red/shades-of-red-02.jpg', alt: 'Red fashion editorial portrait' },
        { src: 'assets/modelling/shades-of-red/shades-of-red-03.jpg', alt: 'Additional look from the Shades of Red editorial' }
      ]
    },
    {
      number: '03',
      label: 'THE CRAFT',
      title: 'Atelier designer',
      // Teaser until the Atelier collection launches. Previous copy:
      // 'Stage couture and statement garments, thoughtfully conceived and made for a moment worth remembering.'
      // tags: ['Couture', 'Stagewear', 'Commissions']
      description: 'Couture from the house. The first collection is in the making, and private commissions are open.',
      tags: [],
      serviceName: 'Atelier designer',
      image: 'assets/design/design-collection-cover.jpeg',
      alt: 'Fashion portrait in a mauve jacket and black outfit',
      galleryImages: [
        { src: 'assets/design/portfolio/look-01-design.png', alt: 'Ivory pearl couture gown' },
        { src: 'assets/design/portfolio/look-02-design.png', alt: 'Ivory pearl-embellished couture gown' },
        { src: 'assets/design/portfolio/look-03-design.png', alt: 'Golden bow embellished evening gown' },
        { src: 'assets/design/portfolio/look-04-design.png', alt: 'Magenta satin draped ensemble' },
        { src: 'assets/design/portfolio/look-05-design.png', alt: 'Lavender crystal corset gown' },
        { src: 'assets/design/portfolio/look-01-model.jpg', alt: 'Model wearing a crystal pearl evening gown' },
        { src: 'assets/design/portfolio/look-02-model.jpg', alt: 'Model wearing an ivory pearl-embellished gown' },
        { src: 'assets/design/portfolio/look-03-model.jpg', alt: 'Model wearing a golden bow evening gown' },
        { src: 'assets/design/portfolio/look-04-model.jpg', alt: 'Model wearing a magenta satin ensemble' },
        { src: 'assets/design/portfolio/look-05-model.jpg', alt: 'Model wearing a lavender crystal corset gown' }
      ]
    }
  ],
  wardrobe: [
    { number: '01', name: 'The Entrance', label: 'STAGE · IMPACT', description: 'A commanding stage presence, made for the moment the lights come up.', primary: 'highlightStage' },
    { number: '02', name: 'After Dark', label: 'EDITORIAL · PRESENCE', description: 'An editorial study in expression, light and unmistakable presence.', primary: 'highlightEditorial' },
    { number: '03', name: 'SA Fashion Week', label: 'CAPE TOWN · 2026', description: 'A moment from South African Fashion Week 2026.', video: 'saFashionWeekVideo', primary: 'highlightRunway' },
    { number: '04', name: 'House in Motion', label: 'ENTERTAINMENT · FORM', description: 'Fashion and entertainment meet in a series of striking visual moments.', primary: 'highlightCloseUp' }
  ],
  portfolioTabs: [
    { id: 'performance', label: 'Entertainment' },
    { id: 'modelling', label: 'Modelling' },
    { id: 'ballroom', label: 'Ballroom' },
    { id: 'design', label: 'Atelier designer' }
  ],
  portfolio: {
    performance: [
      { shoot: 'On Stage',
        title: 'Live on stage — 01',
        video: 'assets/performance/performance-01.mp4',
        poster: 'assets/performance/posters/performance-01.jpg',
        alt: 'Live entertainment video 1'
      },
      { shoot: 'On Stage',
        title: 'Live on stage — 02',
        video: 'assets/performance/performance-02.mp4',
        poster: 'assets/performance/posters/performance-02.jpg',
        alt: 'Live entertainment video 2'
      },
      { shoot: 'On Stage',
        title: 'Live on stage — 03',
        video: 'assets/performance/performance-03.mp4',
        poster: 'assets/performance/posters/performance-03.jpg',
        alt: 'Live entertainment video 3'
      },
      { shoot: 'On Stage',
        title: 'Live on stage — 04',
        video: 'assets/performance/performance-04.mp4',
        poster: 'assets/performance/posters/performance-04.jpg',
        alt: 'Live entertainment video 4'
      },
      { shoot: 'On Stage',
        title: 'Halloween entertainment',
        video: 'assets/performance/halloween-performance.mp4',
        poster: 'assets/performance/posters/halloween-performance.jpg',
        alt: 'Halloween entertainment'
      },
      // Highlights from the D:\Kendall phone footage (15-second cuts).
      { shoot: 'On Stage', title: 'Gala night — on stage', video: 'assets/performance/live/live-01.mp4', poster: 'assets/performance/live/posters/live-01.jpg', alt: 'Three performers in gowns on a theatre stage' },
      { shoot: 'On Stage', feature: true, title: 'Gala night — the gown', video: 'assets/performance/live/live-02.mp4', poster: 'assets/performance/live/posters/live-02.jpg', alt: 'Performer at a microphone in an ivory gown under blue light' },
      { shoot: 'On Stage', title: 'Gala night — in red', video: 'assets/performance/live/live-03.mp4', poster: 'assets/performance/live/posters/live-03.jpg', alt: 'Performer in a red gown with a long train on stage' },
      { shoot: 'On Stage', title: 'Gala night — finale', video: 'assets/performance/live/live-04.mp4', poster: 'assets/performance/live/posters/live-04.jpg', alt: 'Performers in white gowns lined up on stage' },
      { shoot: 'On Stage', title: 'Live on stage — 05', video: 'assets/performance/live/live-05.mp4', poster: 'assets/performance/live/posters/live-05.jpg', alt: 'Performer in a coral dress on a curtained stage' },
      { shoot: 'On Stage', title: 'Live on stage — 06', video: 'assets/performance/live/live-06.mp4', poster: 'assets/performance/live/posters/live-06.jpg', alt: 'Performer in white under pink lights' },
      { shoot: 'On Stage', title: 'Live on stage — 07', video: 'assets/performance/live/live-07.mp4', poster: 'assets/performance/live/posters/live-07.jpg', alt: 'Performer in a black corset on a neon-lit stage' },
      { shoot: 'On Stage', title: 'Live on stage — 08', video: 'assets/performance/live/live-08.mp4', poster: 'assets/performance/live/posters/live-08.jpg', alt: 'Performer in a sheer polka-dot bodysuit' },
      { shoot: 'Brunch Shows', title: 'Brunch show', video: 'assets/performance/live/live-09.mp4', poster: 'assets/performance/live/posters/live-09.jpg', alt: 'Daytime brunch performance among the tables' },
      { shoot: 'On Stage', title: 'Club night — Nov 2025', video: 'assets/performance/live/live-10.mp4', poster: 'assets/performance/live/posters/live-10.jpg', alt: 'Performer on a club stage under purple light' },
      { shoot: 'On Stage', title: 'Show night — Mar 2026', video: 'assets/performance/live/live-11.mp4', poster: 'assets/performance/live/posters/live-11.jpg', alt: 'Performer in pink working the front row' },
      { shoot: 'On Stage', title: 'Show night — Mar 2026, II', video: 'assets/performance/live/live-12.mp4', poster: 'assets/performance/live/posters/live-12.jpg', alt: 'Performer in pink on stage' },
      { shoot: 'On Stage', title: 'Show night — Apr 2026', video: 'assets/performance/live/live-13.mp4', poster: 'assets/performance/live/posters/live-13.jpg', alt: 'Performer in a sequinned dress in the crowd' },
      { shoot: 'On Stage', title: 'Show night — Apr 2026, II', video: 'assets/performance/live/live-14.mp4', poster: 'assets/performance/live/posters/live-14.jpg', alt: 'Performer in black thigh-high boots on stage' },
      { shoot: 'Brunch Shows', title: 'Brunch — May 2026', video: 'assets/performance/live/live-15.mp4', poster: 'assets/performance/live/posters/live-15.jpg', alt: 'The brunch crowd during a show' },
      { shoot: 'Brunch Shows', title: 'Brunch — May 2026, II', video: 'assets/performance/live/live-16.mp4', poster: 'assets/performance/live/posters/live-16.jpg', alt: 'Performer in zebra print working the brunch crowd' },
      { shoot: 'On Stage', title: 'On stage — May 2026', video: 'assets/performance/live/live-17.mp4', poster: 'assets/performance/live/posters/live-17.jpg', alt: 'Performer in a blue gown on a dark stage' },
      { shoot: 'On Stage', title: 'On stage — May 2026, II', video: 'assets/performance/live/live-18.mp4', poster: 'assets/performance/live/posters/live-18.jpg', alt: 'Performer in a blue gown with a microphone' },
      { shoot: 'On Stage', title: 'On stage — May 2026, III', video: 'assets/performance/live/live-19.mp4', poster: 'assets/performance/live/posters/live-19.jpg', alt: 'Performer in a pink feathered bodysuit' },
      { shoot: 'On Stage', title: 'Show night — Jul 2026', video: 'assets/performance/live/live-20.mp4', poster: 'assets/performance/live/posters/live-20.jpg', alt: 'Performer in a striped look under purple haze' },
      { shoot: 'On Stage', title: 'Show night — Aug 2026', video: 'assets/performance/live/live-21.mp4', poster: 'assets/performance/live/posters/live-21.jpg', alt: 'Performer in black on a neon-lit stage' },
      { shoot: 'On Stage', title: 'In red — Oct 2026', video: 'assets/performance/live/live-22.mp4', poster: 'assets/performance/live/posters/live-22.jpg', alt: 'Performer in a red halter dress at the bar' },
      { shoot: 'Brunch Shows', title: 'Brunch — Oct 2026', video: 'assets/performance/live/live-23.mp4', poster: 'assets/performance/live/posters/live-23.jpg', alt: 'Daytime brunch performance' },
      { shoot: 'On Stage', title: 'Show night — Oct 2026', video: 'assets/performance/live/live-24.mp4', poster: 'assets/performance/live/posters/live-24.jpg', alt: 'Performers on a neon-lit club stage' },
      { shoot: 'On Stage', title: 'Show night — Oct 2026, II', video: 'assets/performance/live/live-25.mp4', poster: 'assets/performance/live/posters/live-25.jpg', alt: 'Performer in a black corset on a neon-lit stage' },
      { shoot: 'On Stage', title: 'Show night — Nov 2026', video: 'assets/performance/live/live-26.mp4', poster: 'assets/performance/live/posters/live-26.jpg', alt: 'Performer in a striped look on a checkered floor' },
      { shoot: 'On Stage', title: 'Show night — Nov 2026, II', video: 'assets/performance/live/live-27.mp4', poster: 'assets/performance/live/posters/live-27.jpg', alt: 'Performer in a sequinned gown on a curtained stage' },
      { shoot: 'Stage Portraits',
        title: 'A royal entrance',
        image: 'assets/performance/pink-stage-portrait.jpg',
        alt: 'Entertainer smiling in a black stage look against a pink backdrop'
      },
      { shoot: 'Stage Portraits',
        title: 'Electric presence',
        image: 'assets/performance/neon-performance.jpg',
        alt: 'Performer under vivid red and blue stage lighting'
      },
      { shoot: 'Stage Portraits',
        title: 'Pink spotlight',
        image: 'assets/performance/pink-studio-performance.jpg',
        alt: 'Entertainer in a black stage look against a pink studio backdrop'
      }
    ],
    ballroom: [
      {
        title: 'Runway & realness — 01',
        video: 'assets/performance/web/VLAM_2__V1-0026.mp4',
        poster: 'assets/performance/posters/VLAM_2__V1-0026.jpg',
        shoot: 'Runway & Realness',
        alt: 'VLAM Ballroom performance video V1-0026'
      },
      {
        title: 'Runway & realness — 02',
        video: 'assets/performance/web/VLAM__V1-0297.mp4',
        poster: 'assets/performance/posters/VLAM__V1-0297.jpg',
        shoot: 'Runway & Realness',
        alt: 'VLAM Ballroom performance video V1-0297'
      },
      {
        title: 'Runway & realness — 03',
        video: 'assets/performance/web/VLAM__V1-0316.mp4',
        poster: 'assets/performance/posters/VLAM__V1-0316.jpg',
        shoot: 'Runway & Realness',
        alt: 'VLAM Ballroom performance video V1-0316'
      },
      {
        title: 'Runway & realness — 04',
        video: 'assets/performance/web/VLAM__V1-0317.mp4',
        poster: 'assets/performance/posters/VLAM__V1-0317.jpg',
        shoot: 'Runway & Realness',
        alt: 'VLAM Ballroom performance video V1-0317'
      },
      {
        title: 'Runway & realness — 05',
        video: 'assets/performance/web/VLAM__V1-0318.mp4',
        poster: 'assets/performance/posters/VLAM__V1-0318.jpg',
        shoot: 'Runway & Realness',
        alt: 'VLAM Ballroom performance video V1-0318'
      },
      {
        title: 'Runway & realness — 06',
        video: 'assets/performance/web/VLAM__V1-0319.mp4',
        poster: 'assets/performance/posters/VLAM__V1-0319.jpg',
        shoot: 'Runway & Realness',
        alt: 'VLAM Ballroom performance video V1-0319'
      },
      {
        title: 'Runway & realness — 07',
        video: 'assets/performance/web/VLAM_2__V1-0004.mp4',
        poster: 'assets/performance/posters/VLAM_2__V1-0004.jpg',
        shoot: 'Runway & Realness',
        alt: 'VLAM Ballroom performance video V1-0004'
      },
      {
        title: 'Runway & realness — 08',
        video: 'assets/performance/web/VLAM_2__V1-0016.mp4',
        poster: 'assets/performance/posters/VLAM_2__V1-0016.jpg',
        shoot: 'Runway & Realness',
        alt: 'VLAM Ballroom performance video V1-0016'
      },
      // Highlights from the D:\Kendall phone footage (15-second cuts).
      { title: 'Runway & realness — 09', feature: true, video: 'assets/ballroom/ball-01.mp4', poster: 'assets/ballroom/posters/ball-01.jpg', shoot: 'Runway & Realness', alt: 'Raised runway walk through a packed ballroom crowd' },
      { title: 'Runway & realness — 10', video: 'assets/ballroom/ball-02.mp4', poster: 'assets/ballroom/posters/ball-02.jpg', shoot: 'Runway & Realness', alt: 'Runway category at a club ball' }
    ],
    modelling: [
      { title: 'DAF Fashion Show 2026 — the walk', shoot: 'DAF Fashion Show 2026', video: 'assets/modelling/daf-fashion-show-2026/daf-2026-runway.mp4', poster: 'assets/modelling/daf-fashion-show-2026/posters/daf-2026-runway.jpg', alt: 'Runway reel from the DAF Fashion Show 2026' },
      { title: 'Pearl wings', shoot: 'DAF Fashion Show 2026', image: 'assets/modelling/daf-fashion-show-2026/daf-2026-08-bronze-pearl-wing-gown.jpg', alt: 'Runway look in a bronze satin gown with a pearl-encrusted winged bodice' },
      { title: 'Colour stripe', shoot: 'DAF Fashion Show 2026', image: 'assets/modelling/daf-fashion-show-2026/daf-2026-01-crochet-colour-stripe.jpg', alt: 'Runway look in a hot-pink crochet mini dress with a rainbow-striped cut-out bodice and pink cat-eye sunglasses' },
      { title: 'Gold rope', shoot: 'DAF Fashion Show 2026', image: 'assets/modelling/daf-fashion-show-2026/daf-2026-02-pink-satin-gold-rope.jpg', alt: 'Runway look in a pink satin cut-out dress with a gold rope belt and headpiece' },
      { title: 'Mint satin', shoot: 'DAF Fashion Show 2026', image: 'assets/modelling/daf-fashion-show-2026/daf-2026-03-mint-satin-ruffle.jpg', alt: 'Runway look in a strapless mint chiffon top and wide satin trousers' },
      { title: 'Western', shoot: 'DAF Fashion Show 2026', image: 'assets/modelling/daf-fashion-show-2026/daf-2026-04-broderie-denim-western.jpg', alt: 'Runway look in a white broderie blouse, denim mini skirt, cowboy boots and a woven hat' },
      { title: 'Sculpted knit', shoot: 'DAF Fashion Show 2026', image: 'assets/modelling/daf-fashion-show-2026/daf-2026-05-sculpted-knit-wool.jpg', alt: 'Runway look in an oversized textured wool knit and an ivory crochet skirt' },
      { title: 'Nude zip', shoot: 'DAF Fashion Show 2026', image: 'assets/modelling/daf-fashion-show-2026/daf-2026-06-nude-zip-jacket.jpg', alt: 'Runway look in a nude mini dress with an open zip-panel jacket and trainers' },
      { title: 'Sharp shoulders', shoot: 'DAF Fashion Show 2026', image: 'assets/modelling/daf-fashion-show-2026/daf-2026-07-sculpted-shoulder-denim.jpg', alt: 'Runway look in a sculpted-shoulder patchwork denim top and black mini skirt' },
      { title: 'The look', shoot: 'SA Menswear Week 2025', feature: true, video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-06-the-look.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-06-the-look.jpg', alt: 'Close-up on the runway against a green backdrop, hair pulled back, heart earrings' },
      { title: 'The long walk', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-01-long-walk.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-01-long-walk.jpg', alt: 'Wide view of the runway with the audience on both sides' },
      { title: 'In black', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-02-in-black.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-02-in-black.jpg', alt: 'Walking the runway in a black look past the front row' },
      { title: 'Yellow, blue boots', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-03-yellow-blue-boots.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-03-yellow-blue-boots.jpg', alt: 'Runway walk in a yellow bodysuit and pale blue boots' },
      { title: 'Against the pink', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-04-against-the-pink.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-04-against-the-pink.jpg', alt: 'Runway walk in front of a pink backdrop' },
      { title: 'Ace card', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-05-ace-card.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-05-ace-card.jpg', alt: 'Walking in a long black coat as the front row reacts' },
      { title: 'Yellow, the turn', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-07-yellow-the-turn.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-07-yellow-the-turn.jpg', alt: 'The turn at the end of the runway in a yellow bodysuit' },
      { title: 'The finale', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-08-finale.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-08-finale.jpg', alt: 'Finale walk with the full line-up of models' },
      { title: 'Green light', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-09-green-room.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-09-green-room.jpg', alt: 'Runway walk in black against a green backdrop' },
      { title: 'In step', shoot: 'SA Menswear Week 2025', video: 'assets/modelling/sa-menswear-week-2025/sa-menswear-10-in-step.mp4', poster: 'assets/modelling/sa-menswear-week-2025/posters/sa-menswear-10-in-step.jpg', alt: 'Two models walking the runway side by side' },
      { title: 'Summer 2026 — the cover', shoot: 'ATTITUDE × Roch J Swimwear × G_StudioZA', image: 'assets/modelling/attitude-summer-2026/attitude-2026-01-cover.jpg', alt: 'ATTITUDE Summer 2026 Beach Edition cover: five models in swimwear on granite boulders' },
      { title: 'Silver, standing', shoot: 'ATTITUDE × Roch J Swimwear × G_StudioZA', image: 'assets/modelling/attitude-summer-2026/attitude-2026-02-standing-rocks.jpg', alt: 'Profile in a silver bandeau bikini and white sunglasses, leaning on a boulder' },
      { title: 'Silver, reclining', shoot: 'ATTITUDE × Roch J Swimwear × G_StudioZA', image: 'assets/modelling/attitude-summer-2026/attitude-2026-03-reclining-rocks.jpg', alt: 'Reclining across the rocks by the sea in a silver bikini' },
      { title: 'Silver, by the sea', shoot: 'ATTITUDE × Roch J Swimwear × G_StudioZA', image: 'assets/modelling/attitude-summer-2026/attitude-2026-04-sunglasses-portrait.jpg', alt: 'Three-quarter portrait in a silver bikini, white sunglasses and a long pendant necklace' },
      { title: 'Silver, in the sun', shoot: 'ATTITUDE × Roch J Swimwear × G_StudioZA', image: 'assets/modelling/attitude-summer-2026/attitude-2026-05-seated-sun.jpg', alt: 'Seated on a boulder, face to the sun, in a silver bikini' },
      { title: 'Silver, close', shoot: 'ATTITUDE × Roch J Swimwear × G_StudioZA', image: 'assets/modelling/attitude-summer-2026/attitude-2026-06-lounging-rocks.jpg', alt: 'Close portrait lounging on the rocks in white sunglasses' },
      { title: 'Under the light', shoot: 'Elegance, With an Edge', image: 'assets/modelling/black-couture-studio/black-couture-01-octabox.jpg', alt: 'Studio portrait in a black rose-trimmed corset and tulle mermaid skirt on a round plinth beneath a large softbox' },
      { title: 'The tulle swirl', shoot: 'Elegance, With an Edge', image: 'assets/modelling/black-couture-studio/black-couture-02-tulle-swirl.jpg', alt: 'Black tulle train swept in a wide circle around a mermaid gown between two studio lights' },
      { title: 'Wings of tulle', shoot: 'Elegance, With an Edge', image: 'assets/modelling/black-couture-studio/black-couture-03-tulle-wings.jpg', alt: 'Front-on in a black rose corset as tiers of tulle fly out on both sides, studio lights behind' },
      { title: 'Arms raised', shoot: 'Elegance, With an Edge', image: 'assets/modelling/black-couture-studio/black-couture-04-arms-raised.jpg', alt: 'Low-key portrait with arms raised overhead in a black corset and sheer tulle skirt, half in shadow' },
      { title: 'On the runway — 01', shoot: 'Runway', video: 'assets/modelling/runway/runway-01.mp4', poster: 'assets/modelling/runway/posters/runway-01.jpg', alt: 'Runway walk in an ivory sheer coat and thigh-high boots (December 2025)' },
      { title: 'On the runway — 02', shoot: 'Runway', video: 'assets/modelling/runway/runway-02.mp4', poster: 'assets/modelling/runway/posters/runway-02.jpg', alt: 'Runway walk in a printed coat and thigh-high boots (December 2025)' },
      { title: 'On the runway — 03', shoot: 'Runway', video: 'assets/modelling/runway/runway-03.mp4', poster: 'assets/modelling/runway/posters/runway-03.jpg', alt: 'Group runway walk under yellow stage lights (December 2025)' },
      { title: 'On the runway — 04', shoot: 'Runway', video: 'assets/modelling/runway/runway-04.mp4', poster: 'assets/modelling/runway/posters/runway-04.jpg', alt: 'Runway walk in red through haze and coloured light (November 2026)' },
      { title: 'On the runway — 05', shoot: 'Runway', video: 'assets/modelling/runway/runway-05.mp4', poster: 'assets/modelling/runway/posters/runway-05.jpg', alt: 'Runway walk under blue and pink stage lights (November 2026)' },
      {
        title: 'Light in the frame',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/master-the-light-02.jpg',
        alt: 'Fashion portrait in an iridescent outfit framed by a glowing light installation'
      },
      {
        title: 'Disco after dark',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/master-the-light-03.jpg',
        alt: 'Portrait in an iridescent outfit beside a mirrored disco ball'
      },
      {
        title: 'A voice in the dark',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/master-the-light-01.jpg',
        alt: 'Dramatic close-up portrait holding a vintage microphone against a black backdrop'
      },
      {
        title: 'Golden hour',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/master-the-light-04.jpg',
        alt: 'Portrait in a black outfit against gold curtains'
      },
      {
        title: 'Under the umbrella',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/umbrella-portrait.jpg',
        alt: 'Model in an iridescent blue-green top holding a transparent umbrella'
      },
      {
        title: 'Silver study',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/silver-portrait.jpg',
        alt: 'Black-and-white portrait against a reflective curtain'
      },
      {
        title: 'Spotlight singer',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/microphone-portrait.jpg',
        alt: 'Low-light portrait holding a vintage microphone'
      },
      {
        title: 'Inside the light',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/wire-light-installation.jpg',
        alt: 'Model in an iridescent outfit posing among illuminated wire frames'
      },
      {
        title: 'Electric reflections',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/disco-ball-portrait.jpg',
        alt: 'Iridescent fashion portrait with a mirrored disco ball and golden curtains'
      },
      {
        title: 'Mirrorball muse',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/mirrorball-portrait.jpg',
        alt: 'Model in a blue-green outfit holding a mirrored disco ball'
      },
      {
        title: 'A borrowed hand',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/mannequin-portrait.jpg',
        alt: 'Fashion portrait beside a mannequin in a matching iridescent outfit'
      },
      {
        title: 'Blue hour',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/workshop-color-portrait-01.jpeg',
        alt: 'Close portrait in a blue-green iridescent fashion look'
      },
      {
        title: 'A study in color',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/workshop-color-portrait-02.jpeg',
        alt: 'Warm close-up portrait in an iridescent blue outfit'
      },
      {
        title: 'The quiet gaze',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/workshop-color-portrait-03.jpeg',
        alt: 'Close-up fashion portrait looking into the distance'
      },
      {
        title: 'Soft focus',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/workshop-color-portrait-04.jpeg',
        alt: 'Close portrait with soft studio lighting'
      },
      {
        title: 'Between looks',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/workshop-color-portrait-05.jpeg',
        alt: 'Reflective portrait in a shimmering blue-green look'
      },
      {
        title: 'Iridescent portrait',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/workshop-color-portrait-06.jpeg',
        alt: 'Model in a vivid iridescent jacket against studio curtains'
      },
      {
        title: 'At ease',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/modelling/master-the-light-portrait-workshop/workshop-color-portrait-07.jpeg',
        alt: 'Relaxed seated portrait in a blue-green fashion look'
      },
      {
        title: 'Jazz festival portrait',
        shoot: 'Cape Town International Jazz Festival',
        image: 'assets/modelling/cape-town-jazz-festival/jazz-festival-editorial.jpg',
        alt: 'Model in a lace look at the Cape Town International Jazz Festival'
      },
      {
        title: 'Pink gown at the Jazz Festival',
        shoot: 'Cape Town International Jazz Festival',
        image: 'assets/modelling/cape-town-jazz-festival/jazz-festival-pink-gown.jpeg',
        alt: 'Model in a pink embellished gown at the Cape Town International Jazz Festival'
      },
      {
        title: 'Sun Met runway look',
        shoot: 'Sun Met 2026',
        image: 'assets/modelling/sun-met-2026/sun-met-2026-runway-look-01.jpg',
        alt: 'Model walking the Sun Met 2026 runway in a black and white look'
      },
      {
        title: 'Sun Met runway collection',
        shoot: 'Sun Met 2026',
        image: 'assets/modelling/sun-met-2026/sun-met-2026-runway-collection.jpg',
        alt: 'Models presenting the Sun Met 2026 runway collection'
      },
      {
        title: 'Sun Met statement gown',
        shoot: 'Sun Met 2026',
        image: 'assets/modelling/sun-met-2026/sun-met-2026-runway-look-02.jpg',
        alt: 'Model wearing a black embellished statement gown on the Sun Met 2026 runway'
      },
      {
        title: 'Rosé in the cellar',
        shoot: 'Collaboration of Designer Claudia and the Tokara Wine Estate',
        image: 'assets/modelling/claudia-tokara-wine-estate/claudia-tokara-look-01.jpeg',
        alt: 'Model in a rose-pink designer look inside the Tokara wine estate cellar'
      },
      {
        title: 'A Tokara collaboration',
        shoot: 'Collaboration of Designer Claudia and the Tokara Wine Estate',
        image: 'assets/modelling/claudia-tokara-wine-estate/claudia-tokara-look-02.jpeg',
        alt: 'Two models wearing designer Claudia looks for the Tokara Wine Estate collaboration'
      },
      {
        title: 'Pink satin at Tokara',
        shoot: 'Collaboration of Designer Claudia and the Tokara Wine Estate',
        image: 'assets/modelling/claudia-tokara-wine-estate/claudia-tokara-look-03.jpeg',
        alt: 'Model in a pink satin atelier look for the Tokara Wine Estate collaboration'
      },
      {
        title: 'A toast to Tokara',
        shoot: 'Collaboration of Designer Claudia and the Tokara Wine Estate',
        image: 'assets/modelling/claudia-tokara-wine-estate/claudia-tokara-look-04.jpeg',
        alt: 'Model in a rose-pink designer look enjoying a glass of wine at Tokara Wine Estate'
      },
      {
        title: 'Sheer in the spotlight',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Master the Light Portrait Workshop',
        image: 'assets/performance/iridescent-portrait.jpg',
        alt: 'Model in a sheer iridescent blue and green dress'
      },
      {
        title: 'A statement in red',
        shoot: 'Red Fits',
        image: 'assets/modelling/shades-of-red/shades-of-red-01.jpg',
        alt: 'Two models in red looks for a fashion editorial'
      },
      {
        title: 'Red, in the spotlight',
        shoot: 'Red Fits',
        image: 'assets/modelling/shades-of-red/shades-of-red-02.jpg',
        alt: 'Model in a red suit against a red backdrop'
      },
      {
        title: 'Power dressing',
        shoot: 'Red Fits',
        image: 'assets/modelling/shades-of-red/shades-of-red-03.jpg',
        alt: 'Two models in coordinated red outfits'
      },
      {
        title: 'At the mannequin',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'At the Office',
        image: 'assets/modelling/at-the-office/at-the-office-01.jpg',
        alt: 'Editorial collage with a model and a mannequin'
      },
      {
        title: 'A voice in the dark',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'At the Office',
        image: 'assets/modelling/at-the-office/at-the-office-02.jpg',
        alt: 'Split portrait of a model with a microphone and a disco ball'
      },
      {
        title: 'Light and reflection',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'At the Office',
        image: 'assets/modelling/at-the-office/at-the-office-03.jpg',
        alt: 'Editorial collage of a model in monochrome and colour'
      },
      {
        title: 'A moment on the mic',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'At the Office',
        image: 'assets/modelling/at-the-office/at-the-office-04.jpeg',
        alt: 'Model in an iridescent blue jacket beside a vintage microphone'
      },
      {
        title: 'In the spotlight',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'At the Office',
        image: 'assets/modelling/at-the-office/at-the-office-05.jpeg',
        alt: 'Dramatic portrait holding a vintage microphone against a dark background'
      },
      {
        title: 'Framed by light',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-01.jpg',
        alt: 'Black-and-white portrait against a curtain'
      },
      {
        title: 'Reaching upward',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-02.jpg',
        alt: 'Black-and-white fashion portrait with one arm raised'
      },
      {
        title: 'A study in contrast',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-03.jpg',
        alt: 'Close-up black-and-white portrait'
      },
      {
        title: 'A moment of joy',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-04.jpg',
        alt: 'Smiling model in a black-and-white editorial'
      },
      {
        title: 'Quiet strength',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-05.jpg',
        alt: 'Profile portrait in a black-and-white fashion editorial'
      },
      {
        title: 'Through the lens',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-06.jpg',
        alt: 'Black-and-white portrait with hands reaching toward the camera'
      },
      {
        title: 'A joyful moment',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-07.jpeg',
        alt: 'Smiling black-and-white close-up portrait'
      },
      {
        title: 'Silver silhouette',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-08.jpeg',
        alt: 'Black-and-white portrait in a sculptural fashion jacket'
      },
      {
        title: 'The voice',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-09.jpeg',
        alt: 'Side portrait holding a microphone in dramatic black and white'
      },
      {
        title: 'Looking up',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-10.jpeg',
        alt: 'Expressive black-and-white portrait with a joyful upward gaze'
      },
      {
        title: 'A closer study',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-11.jpeg',
        alt: 'Close black-and-white fashion portrait'
      },
      {
        title: 'Reflective',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-12.jpeg',
        alt: 'Black-and-white portrait in a reflective fashion jacket'
      },
      {
        title: 'A smile in monochrome',
        collection: 'Master the Light Portrait Workshop',
        shoot: 'Black & White',
        image: 'assets/modelling/black-and-white/black-and-white-13.jpeg',
        alt: 'Smiling model in a black-and-white studio portrait'
      }
    ],
    design: []
  },
  // Approved client reviews. Add entries like:
  // { quote: 'An unforgettable night.', name: 'Thandi M.', context: 'Private birthday, Cape Town', rating: 5 }
  testimonials: [],
  // Events. Dates are YYYY-MM-DD in Cape Town time. Past dates drop off the list automatically.
  // Calendar cleared for now. Add confirmed bookings here, e.g.
  // { date: '2027-02-14', title: 'Show name', service: 'Entertainment', venue: 'Venue', time: '20:00' }
  // The draft's demo events, kept for reference:
  //   { date: '2026-11-07', title: 'Royal Brunch Reign', service: 'Entertainment', venue: 'Venue to be confirmed', time: '11:00' },
  //   { date: '2026-11-14', title: 'Midnight Revue', service: 'Entertainment', venue: 'Venue to be confirmed', time: '21:00' },
  //   { date: '2026-11-19', title: 'Runway Showcase', service: 'Modelling', venue: 'Cape Town', time: '19:00' },
  //   { date: '2026-11-26', title: 'Atelier Open Day', service: 'Atelier designer', venue: 'Studio, Cape Town', time: '10:00' },
  //   { date: '2026-12-05', title: 'Festive Coronation Ball', service: 'Entertainment', venue: 'Venue to be confirmed', time: '20:00' },
  //   { date: '2026-12-12', title: 'Couture Campaign Shoot', service: 'Modelling', venue: 'Studio, Cape Town', time: '09:00' },
  //   { date: '2026-12-18', title: 'Capsule Collection Preview', service: 'Atelier designer', venue: 'Venue to be confirmed', time: '18:00' }
  schedule: [],
  footer: {
    eyebrow: 'YOUR NIGHT. YOUR MOMENT. YOUR DYNASTY.',
    links: [
      { title: 'THE HOUSE', items: [{ label: 'About', href: '#about' }, { label: 'Services', href: '#services' }, { label: 'Highlights', href: '#wardrobe' }] },
      { title: 'CONNECT', items: [{ label: 'Portfolio', href: '#portfolio' }, { label: 'Schedule', href: '#schedule' }, { label: 'Email', href: 'mailto:' + window.siteSettings.email }] },
      { title: 'SOCIAL', items: [
        { label: 'Instagram ↗', href: window.siteSettings.social.instagram },
        { label: 'TikTok ↗', href: window.siteSettings.social.tiktok },
        { label: 'WhatsApp ↗', href: window.siteSettings.social.whatsapp }
      ] }
    ]
  }
};
