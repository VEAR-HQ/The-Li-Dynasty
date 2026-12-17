/* Render the page, then initialize each component's interaction module. */
window.__liDynastyImages = window.liDynastyImages;
window.__siteData = window.siteData;

const app = document.getElementById('app');
if (!app) throw new Error('The Li Dynasty app root is missing.');
app.innerHTML = window.components.renderApp(window.__siteData);

const modules = window.LiDynasty.modules;
modules.app.init();
modules.header.init();
modules.navigation.init();
modules.modals.init();
modules.reel?.init();
modules.chat?.init();
modules.portfolio.init();
modules.schedule.init();
modules.reviews.init();
modules.offering.init();
modules.highlights.init();
modules.app.initScrollEffects();