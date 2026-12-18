/* Festive (Christmas) popup on the home page.
   Same behaviour as the original <FestivalPopup />: opens 1.5s after load unless dismissed in this
   browser session; closes via the X button or a click on the dark overlay. */
(function () {
  var KEY = "christmasPopupDismissed";
  var tpl = document.getElementById("festive-popup-template");
  if (!tpl) return;

  var overlay = null;

  function close() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    try { sessionStorage.setItem(KEY, "true"); } catch (e) { /* storage unavailable */ }
  }

  function open() {
    var dismissed = false;
    try { dismissed = !!sessionStorage.getItem(KEY); } catch (e) { /* ignore */ }
    if (dismissed || overlay) return;

    overlay = tpl.content.firstElementChild.cloneNode(true);
    overlay.querySelector(".festive-popup__modal").addEventListener("click", function (e) { e.stopPropagation(); });
    overlay.querySelector(".festive-popup__close").addEventListener("click", close);
    overlay.addEventListener("click", close);
    document.body.appendChild(overlay);
  }

  setTimeout(open, 1500);
})();
