/* Shared component namespace and DOM query helpers. */

window.LiDynasty = window.LiDynasty || {};
window.LiDynasty.modules = window.LiDynasty.modules || {};
window.LiDynasty.$ = (selector) => document.querySelector(selector);
window.LiDynasty.$$ = (selector) => [...document.querySelectorAll(selector)];
