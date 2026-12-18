/* Shared layout components: header and footer, rendered on every page.
   All brand details come from js/site-data.js (static demo data - no database, no admin settings). */
(function () {
  var I = window.SITE_ICONS;
  var D = window.SITE_DATA;
  var esc = Site.escapeHtml;
  var r = Site.root;

  var LINKS = {
    home: r + "index.html",
    cakes: r + "pages/cakes.html",
    cookies: r + "pages/cookies.html",
    gallery: r + "pages/gallery.html",
    about: r + "pages/about.html",
    contact: r + "pages/contact.html",
  };

  function navItem(key, label) {
    var active = Site.page === key;
    return (
      '<li class="nav-item"><a href="' +
      LINKS[key] +
      '" class="nav-link' +
      (active ? " active" : "") +
      '"' +
      (active ? ' aria-current="page"' : "") +
      ">" +
      label +
      "</a></li>"
    );
  }

  /* ------------------------------ header ------------------------------ */
  function headerHtml() {
    var links = [
      ["home", "Home"],
      ["cakes", "Cakes"],
      ["cookies", "Cookies"],
      ["gallery", "Gallery"],
      ["about", "About"],
      ["contact", "Contact"],
    ]
      .map(function (l) {
        var active = Site.page === l[0];
        return (
          '<li><a href="' +
          LINKS[l[0]] +
          '" class="snav__link' +
          (active ? " is-active" : "") +
          '"' +
          (active ? ' aria-current="page"' : "") +
          ">" +
          l[1] +
          "</a></li>"
        );
      })
      .join("");
    return (
      '<header class="site-header">' +
      '<div class="topbar"><div class="container topbar__inner">' +
      "<p>Celebrate Every Moment with Something Sweet</p>" +
      '<a href="' +
      esc(D.phoneHref) +
      '">' +
      I.ftPhone +
      esc(D.phone) +
      "</a></div></div>" +
      '<nav class="navbar navbar-expand-lg custom-navbar site-nav"><div class="container">' +
      '<a class="navbar-brand brand" href="' +
      LINKS.home +
      '"><img src="' +
      r +
      'assets/images/logo.svg" alt="' +
      esc(D.name) +
      ' logo" width="46" height="46" />' +
      '<span class="brand__text"><strong>' +
      esc(D.shortName) +
      "</strong><small>" +
      esc(D.headerSub) +
      "</small></span></a>" +
      '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>' +
      '<div class="collapse navbar-collapse" id="menu">' +
      '<ul class="snav">' +
      links +
      "</ul>" +
      '<div class="snav__actions">' +
      '<a class="snav__icon" href="' +
      esc(D.social.instagram.url) +
      '" target="_blank" rel="noreferrer" aria-label="Instagram">' +
      I.headerInstagram +
      "</a>" +
      '<a class="snav__icon" href="https://wa.me/' +
      D.whatsappNumber +
      '" target="_blank" rel="noreferrer" aria-label="WhatsApp">' +
      I.headerWhatsapp +
      "</a>" +
      '<a class="btn-red btn-red--sm" href="' +
      LINKS.contact +
      '">Order now</a>' +
      "</div></div></div></nav></header>"
    );
  }

  /* ------------------------------ footer ------------------------------ */
  function footerHtml() {
    function col(title, items) {
      return (
        '<div><h3 class="ft__title">' +
        title +
        '</h3><ul class="ft__list">' +
        items
          .map(function (l) {
            return '<li><a href="' + LINKS[l[1]] + '">' + l[0] + "</a></li>";
          })
          .join("") +
        "</ul></div>"
      );
    }
    var social = [
      ["instagram", I.socialInstagram],
      ["facebook", I.socialFacebook],
      ["pinterest", I.socialPinterest],
    ]
      .map(function (s) {
        var item = D.social[s[0]];
        return (
          '<li><a href="' +
          esc(item.url) +
          '" target="_blank" rel="noopener noreferrer" aria-label="' +
          esc(item.label) +
          '" title="' +
          esc(item.label) +
          '">' +
          s[1] +
          "</a></li>"
        );
      })
      .join("");
    return (
      '<footer class="ft">' +
      '<div class="container ft__top">' +
      '<div class="ft__brand">' +
      '<a class="ft__logo" href="' +
      LINKS.home +
      '"><img src="' +
      r +
      'assets/images/logo.svg" alt="" width="56" height="56" />' +
      "<span><strong>" +
      esc(D.shortName) +
      "</strong><small>Bakehouse</small></span></a>" +
      '<p class="ft__tagline">' +
      esc(D.tagline) +
      "</p>" +
      '<p class="ft__text">' +
      esc(D.description) +
      "</p>" +
      '<a class="btn-red ft__cta" href="' +
      LINKS.contact +
      '">Plan your order ' +
      I.ftArrow +
      "</a></div>" +
      '<nav class="ft__nav" aria-label="Footer navigation">' +
      col("Bakes", [
        ["Cakes", "cakes"],
        ["Cookies", "cookies"],
        ["Gallery", "gallery"],
      ]) +
      col("Bakehouse", [
        ["Home", "home"],
        ["About us", "about"],
        ["Contact", "contact"],
      ]) +
      "</nav>" +
      '<div class="ft__card"><h3 class="ft__card-title">Visit &amp; contact</h3><ul>' +
      "<li>" +
      I.ftPin +
      "<span>" +
      D.address.map(esc).join("<br />") +
      "</span></li>" +
      "<li>" +
      I.ftClock +
      "<span>" +
      esc(D.hours) +
      "</span></li>" +
      "<li>" +
      I.ftPhone +
      '<a href="' +
      esc(D.phoneHref) +
      '">' +
      esc(D.phone) +
      "</a></li>" +
      "<li>" +
      I.ftMail +
      '<a href="mailto:' +
      esc(D.email) +
      '">' +
      esc(D.email) +
      "</a></li>" +
      "<li>" +
      I.ftWhatsapp +
      '<a href="https://wa.me/' +
      D.whatsappNumber +
      '" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></li>' +
      "</ul></div></div>" +
      '<div class="ft__bar"><div class="container ft__bar-inner">' +
      "<p>© " +
      new Date().getFullYear() +
      " " +
      esc(D.name) +
      ". All rights reserved.</p>" +
      '<ul class="ft__social">' +
      social +
      "</ul>" +
      '<p class="ft__demo">' +
      esc(D.demoNotice) +
      "</p></div></div></footer>"
    );
  }

  document.getElementById("site-header").outerHTML = headerHtml();
  document.getElementById("site-footer").outerHTML = footerHtml();
})();
