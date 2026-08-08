/* Daya Home Cleaning — GA4 configuration and conversion events.
   The placeholder keeps analytics fully disabled until a real ID is added. */
const DAYA_ANALYTICS = {
  measurementId: "G-M3LH95LLW8",
  debug: false
};

const isRealMeasurementId = id => /^G-[A-Z0-9]+$/i.test(id) && !/^G-X+$/i.test(id);
const analyticsEnabled = isRealMeasurementId(DAYA_ANALYTICS.measurementId);

window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };

if (analyticsEnabled) {
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(DAYA_ANALYTICS.measurementId)}`;
  document.head.appendChild(tag);
  window.gtag("js", new Date());
  window.gtag("config", DAYA_ANALYTICS.measurementId, {
    send_page_view: true,
    debug_mode: DAYA_ANALYTICS.debug
  });
}

function trackDayaEvent(name, parameters = {}) {
  if (!analyticsEnabled) return;
  window.gtag("event", name, {
    page_path: window.location.pathname,
    page_title: document.title,
    ...parameters
  });
}

function eventForLink(link) {
  const href = link.href || "";
  const path = link.getAttribute("href") || "";
  if (href.includes("/daya-estimate")) return ["estimate_click", {link_url: href}];
  if (href.includes("smart-booking") && href.includes("daya-booking")) return ["booking_click", {link_url: href}];
  if (path.startsWith("sms:")) return ["sms_click", {link_url: path}];
  if (path.startsWith("tel:")) return ["phone_click", {link_url: path}];
  if (path.startsWith("mailto:")) return ["email_click", {link_url: path}];
  if (href.includes("share.google")) return ["google_business_click", {link_url: href}];
  if (href.includes("instagram.com/dayahomecleaning")) return ["social_click", {platform: "instagram", link_url: href}];
  if (href.includes("facebook.com/")) return ["social_click", {platform: "facebook", link_url: href}];
  if (/\/house-cleaning-[a-z-]+-ma\.html/.test(path)) return ["local_page_click", {destination: path}];
  if (/\/(regular-house-cleaning|deep-cleaning|move-in-move-out-cleaning|post-construction-cleaning)\.html/.test(path)) return ["service_page_click", {destination: path}];
  return null;
}

document.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link) return;
  const tracked = eventForLink(link);
  if (tracked) trackDayaEvent(tracked[0], tracked[1]);
}, {capture: true});

window.DayaAnalytics = Object.freeze({
  enabled: analyticsEnabled,
  measurementId: DAYA_ANALYTICS.measurementId,
  track: trackDayaEvent
});
