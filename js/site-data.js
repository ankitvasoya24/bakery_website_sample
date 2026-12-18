/* ==========================================================================
   Static DEMO data for the whole site (fictional brand).
   Nothing here comes from a database, admin panel or API. Every name, phone
   number, e-mail address, street address and social link is made up
   (".example" domains and 555-01xx numbers are reserved for fiction/testing).
   Edit this file to change the header, footer, WhatsApp links and enquiry texts.
   ========================================================================== */
window.SITE_DATA = {
  name: "Sugar & Sage Bakehouse",
  shortName: "Sugar & Sage",
  tagline: "Where every slice feels like a celebration.",
  headerSub: "Bakehouse",
  description:
    "Small-batch eggless cakes, cookies and celebration bakes, made fresh every morning in our neighbourhood kitchen.",
  phone: "+1 (555) 010-0142",
  phoneHref: "tel:+15550100142",
  whatsappNumber: "15550100142",
  email: "hello@sugarandsage.example",
  address: ["42 Orchard Lane, Suite 7", "Maplewood, ST 00000"],
  hours: "Mon – Sat · 9:00 AM – 8:00 PM",
  social: {
    instagram: {
      label: "Instagram",
      handle: "@sugarandsage.demo",
      url: "https://example.com/sugarandsage/instagram",
    },
    facebook: {
      label: "Facebook",
      handle: "Sugar & Sage Bakehouse",
      url: "https://example.com/sugarandsage/facebook",
    },
    pinterest: {
      label: "Pinterest",
      handle: "sugarandsage",
      url: "https://example.com/sugarandsage/pinterest",
    },
  },
  demoNotice: "Demo website",
};

/* Small shared helpers */
window.Site = window.Site || {};
Site.root = document.body.dataset.root || "";
Site.page = document.body.dataset.page || "";

/** Pre-filled WhatsApp enquiry link used by the product cards. */
Site.whatsappUrl = function (message) {
  return (
    "https://wa.me/" +
    SITE_DATA.whatsappNumber +
    "?text=" +
    encodeURIComponent(message)
  );
};

/** Escape text before putting it into innerHTML. */
Site.escapeHtml = function (value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};
