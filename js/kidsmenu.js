/* Kids special menu: one product + live search (port of the React <Kidsmenu /> page). */
(function () {
  var items = [
    {
      id: 1,
      name: "Dry Fruit Ragi Cookies",
      description:
        "Healthy, tasty & made with love especially for kids! No Maida, made with Shakar.",
      price: "₹250",
      unit: "250 gm",
      image: "cookies/dryfruitragi.jpg",
      badge: "KID'S SPECIAL",
    },
  ];
  var results = document.getElementById("kids-results");
  var input = document.getElementById("kids-search");
  var esc = Site.escapeHtml;

  function cardHtml(item) {
    return (
      '<div class="catalog-card">' +
      '<div class="kids-card__media">' +
      '<img src="' +
      Site.root +
      "assets/images/" +
      item.image +
      '" alt="' +
      esc(item.name) +
      '" loading="lazy" decoding="async" class="kids-card__image" />' +
      '<span class="kids-card__badge">' +
      esc(item.badge) +
      "</span></div>" +
      '<div class="catalog-card__body">' +
      '<h4 class="catalog-card__title">' +
      esc(item.name) +
      "</h4>" +
      '<p class="catalog-card__text">' +
      esc(item.description) +
      "</p>" +
      '<div class="catalog-card__footer"><div class="kids-card__price-row">' +
      '<span class="kids-card__price">' +
      esc(item.price) +
      "</span>" +
      '<span class="kids-card__unit"> / ' +
      esc(item.unit) +
      "</span></div></div></div></div>"
    );
  }

  function render() {
    var q = input.value.toLowerCase();
    var list = items.filter(function (i) {
      return (
        i.name.toLowerCase().indexOf(q) !== -1 ||
        i.description.toLowerCase().indexOf(q) !== -1
      );
    });
    results.innerHTML =
      '<div class="catalog-grid">' +
      list.map(cardHtml).join("") +
      "</div>" +
      (list.length === 0
        ? '<div class="catalog-empty"><h3>No items found matching "' +
          esc(input.value) +
          '"</h3><p>Try searching for options like "Ragi" or "Dry Fruit".</p></div>'
        : "");
  }

  input.addEventListener("input", render);
  render();
})();
