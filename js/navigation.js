/* Navbar behaviour: mobile menu (a vanilla replacement for Bootstrap's "collapse" plugin),
   closing the menu on link click, and a shadow once the page is scrolled. Uses Bootstrap's own CSS classes/animation (.collapse,
   .collapsing, .show), so the open/close animation is identical. */
(function () {
  var navbar = document.querySelector(".custom-navbar");
  if (navbar) {
    var onScroll = function () {
      navbar.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var toggler = document.querySelector(".navbar-toggler");
  var menu = document.getElementById("menu");
  if (!toggler || !menu) return;

  var transitioning = false;

  function afterTransition(el, done) {
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      el.removeEventListener("transitionend", onEnd);
      done();
    }
    function onEnd(e) {
      if (e.target === el) finish();
    }
    el.addEventListener("transitionend", onEnd);
    // Safety net, same idea as Bootstrap's emulated transition end.
    var d = parseFloat(getComputedStyle(el).transitionDuration) * 1000 || 0;
    setTimeout(finish, d + 5);
  }

  function show() {
    if (transitioning || menu.classList.contains("show")) return;
    menu.classList.remove("collapse");
    menu.classList.add("collapsing");
    menu.style.height = "0px";
    toggler.classList.remove("collapsed");
    toggler.setAttribute("aria-expanded", "true");
    transitioning = true;
    afterTransition(menu, function () {
      transitioning = false;
      menu.classList.remove("collapsing");
      menu.classList.add("collapse", "show");
      menu.style.height = "";
    });
    menu.style.height = menu.scrollHeight + "px";
  }

  function hide() {
    if (transitioning || !menu.classList.contains("show")) return;
    menu.style.height = menu.getBoundingClientRect().height + "px";
    void menu.offsetHeight; // force reflow
    menu.classList.add("collapsing");
    menu.classList.remove("collapse", "show");
    toggler.classList.add("collapsed");
    toggler.setAttribute("aria-expanded", "false");
    transitioning = true;
    afterTransition(menu, function () {
      transitioning = false;
      menu.classList.remove("collapsing");
      menu.classList.add("collapse");
    });
    menu.style.height = "";
  }

  toggler.addEventListener("click", function () {
    if (menu.classList.contains("show")) hide();
    else show();
  });

  // Links inside the navbar: close the mobile menu; clicking the page you are already on does not reload it
  // (the React router behaved the same way).
  document
    .querySelector(".custom-navbar")
    .addEventListener("click", function (e) {
      var link = e.target.closest("a[href]");
      if (!link || link.target === "_blank") return;
      hide();
      var dest = new URL(link.href, location.href);
      if (
        dest.origin === location.origin &&
        dest.pathname === location.pathname &&
        !dest.hash
      ) {
        e.preventDefault();
      }
    });
})();
