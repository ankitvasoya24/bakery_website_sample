/* Gallery page: Pinterest-style masonry layout and full-screen lightbox.
   Images keep their original aspect ratios; columns pack each photo into the
   shortest column so the wall stays visually balanced. */
(function () {
  var masonry = document.getElementById("gallery-masonry");
  var lightbox = document.getElementById("gallery-lightbox");
  if (!masonry || !lightbox) return;

  var items = Array.prototype.slice.call(
    masonry.querySelectorAll(".gallery-item"),
  );
  var lbImg = lightbox.querySelector(".gallery-lightbox__img");
  var lbCount = lightbox.querySelector(".gallery-lightbox__count");
  var btnClose = lightbox.querySelector(".gallery-lightbox__close");
  var btnPrev = lightbox.querySelector(".gallery-lightbox__prev");
  var btnNext = lightbox.querySelector(".gallery-lightbox__next");
  var current = 0;
  var lastFocus = null;
  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  function columnCount() {
    var w = window.innerWidth;
    if (w < 768) return 1;
    if (w < 1024) return 3;
    return 4;
  }

  function gapSize() {
    var w = window.innerWidth;
    if (w < 768) return 16;
    if (w < 1024) return 14;
    return 18;
  }

  function layout() {
    var cols = columnCount();
    var gap = gapSize();
    var width = masonry.clientWidth;
    if (!width) return;

    var colW = (width - gap * (cols - 1)) / cols;
    var heights = [];
    var i;
    for (i = 0; i < cols; i++) heights[i] = 0;

    masonry.classList.add("is-masonry");

    items.forEach(function (item) {
      var img = item.querySelector("img");
      var natW = Number(img.getAttribute("width")) || img.naturalWidth || 1;
      var natH = Number(img.getAttribute("height")) || img.naturalHeight || 1;
      var itemH = colW * (natH / natW);
      var col = 0;
      for (i = 1; i < cols; i++) {
        if (heights[i] < heights[col]) col = i;
      }
      item.style.width = colW + "px";
      item.style.left = col * (colW + gap) + "px";
      item.style.top = heights[col] + "px";
      heights[col] += itemH + gap;
    });

    var maxH = 0;
    for (i = 0; i < cols; i++) {
      if (heights[i] > maxH) maxH = heights[i];
    }
    masonry.style.height = Math.max(0, maxH - gap) + "px";
  }

  function show(index) {
    current = (index + items.length) % items.length;
    var img = items[current].querySelector("img");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCount.textContent = current + 1 + " / " + items.length;
  }

  function open(index) {
    lastFocus = document.activeElement;
    show(index);
    lightbox.hidden = false;
    document.body.classList.add("gallery-lock");
    btnClose.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.classList.remove("gallery-lock");
    lbImg.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  items.forEach(function (item, index) {
    item.addEventListener("click", function () {
      open(index);
    });
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", function () {
    show(current - 1);
  });
  btnNext.addEventListener("click", function () {
    show(current + 1);
  });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      show(current + 1);
    }
  });

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layout, reduceMotion ? 0 : 80);
  });

  layout();
  window.addEventListener("load", layout);
})();
