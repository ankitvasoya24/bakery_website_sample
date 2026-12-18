/* Cakes and Cookies catalogue: category tabs + live text search + product grid.
   Port of the React <Cakes /> and <Cookies /> pages (same filtering rules). */
(function () {
  var isCakes = Site.page === "cakes";
  var items = isCakes ? window.SITE_CAKES : window.SITE_COOKIES;
  var results = document.getElementById("catalog-results");
  var searchInput = document.getElementById("catalog-search");
  var tabs = Array.prototype.slice.call(
    document.querySelectorAll(".catalog-tab-btn"),
  );
  var esc = Site.escapeHtml;

  var state = { query: "", category: "All" };

  function cardHtml(item) {
    var message = isCakes
      ? "Hi Sugar & Sage! I'm interested in ordering the \"" +
        item.name +
        '" cake (' +
        item.unit +
        "). Could you please share the availability?"
      : "Hi Sugar & Sage! I'm interested in ordering the \"" +
        item.name +
        '" cookies (' +
        item.unit +
        "). Could you please share the availability?";
    return (
      '<div class="catalog-card">' +
      '<div class="catalog-card__media' +
      (isCakes ? "" : " cookies-card__media") +
      '">' +
      '<img src="' +
      Site.root +
      "assets/images/" +
      item.image +
      '" alt="' +
      esc(item.name) +
      '" loading="lazy" decoding="async" class="catalog-card__image" />' +
      "</div>" +
      '<div class="catalog-card__body">' +
      '<span class="catalog-card__category">' +
      esc(item.category) +
      "</span>" +
      '<h4 class="catalog-card__title">' +
      esc(item.name) +
      "</h4>" +
      '<p class="catalog-card__text">' +
      esc(item.description) +
      "</p>" +
      '<div class="catalog-card__footer">' +
      '<a href="' +
      Site.whatsappUrl(message) +
      '" target="_blank" rel="noopener noreferrer" class="premium-luxury-link">' +
      '<span class="whatsapp-icon-wrapper">' +
      SITE_ICONS.cardWhatsapp +
      "</span>" +
      '<span class="premium-link-text">DM for Order/Inquiry</span></a>' +
      "</div></div></div>"
    );
  }

  function emptyHtml() {
    return isCakes
      ? '<div class="catalog-empty"><h3>No signature cakes found</h3><p>Try resetting your filter tabs or refining your search words.</p></div>'
      : '<div class="catalog-empty"><h3>No cookies found matching "' +
          esc(state.query) +
          '"</h3><p>Try resetting your filter tabs or refining your search words.</p></div>';
  }

  function render() {
    var q = state.query.toLowerCase();
    var list = items.filter(function (item) {
      var matchesCategory =
        state.category === "All" || item.category === state.category;
      var matchesSearch =
        item.name.toLowerCase().indexOf(q) !== -1 ||
        item.description.toLowerCase().indexOf(q) !== -1;
      return matchesCategory && matchesSearch;
    });
    results.innerHTML =
      '<div class="catalog-grid">' +
      list.map(cardHtml).join("") +
      "</div>" +
      (list.length === 0 ? emptyHtml() : "");
  }

  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.category = btn.dataset.category;
      tabs.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      render();
    });
  });

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value;
    render();
  });

  render();
})();
