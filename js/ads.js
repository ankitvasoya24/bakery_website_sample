/* Loads the matching Adsterra banner for the current screen width.
   Each banner code stays exactly as supplied and runs inside its own frame,
   because Adsterra banner scripts share one global atOptions object. */
(function () {
  var leaderboard = document.getElementById("ad-leaderboard");
  var skyscraper = document.getElementById("ad-skyscraper");
  if (!leaderboard && !skyscraper) return;

  var currentLeader = "";
  var resizeTimer = null;

  function leaderboardForWidth(width) {
    if (width >= 768) {
      return { id: "adsterra-728x90", size: "728x90", width: 728, height: 90 };
    }
    if (width >= 468) {
      return { id: "adsterra-468x60", size: "468x60", width: 468, height: 60 };
    }
    return { id: "adsterra-320x50", size: "320x50", width: 320, height: 50 };
  }

  function frameDocument(markup) {
    return (
      "<!DOCTYPE html><html><head><meta charset=\"utf-8\">" +
      "<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;}</style>" +
      "</head><body>" +
      markup +
      "</body></html>"
    );
  }

  function mount(slot, templateId, width, height) {
    var template = document.getElementById(templateId);
    if (!slot || !template) return;

    var frame = document.createElement("iframe");
    frame.className = "ad-slot__frame";
    frame.title = "Advertisement";
    frame.width = String(width);
    frame.height = String(height);
    frame.setAttribute("scrolling", "no");
    frame.srcdoc = frameDocument(template.innerHTML);

    var label = slot.querySelector(".ad-slot__label");
    slot.innerHTML = "";
    if (label) slot.appendChild(label);
    slot.appendChild(frame);
  }

  function render() {
    if (leaderboard) {
      var choice = leaderboardForWidth(window.innerWidth);
      if (currentLeader !== choice.id) {
        currentLeader = choice.id;
        leaderboard.setAttribute("data-ad-size", choice.size);
        mount(leaderboard, choice.id, choice.width, choice.height);
      }
    }

    if (skyscraper) {
      var showSky = window.innerWidth >= 768;
      skyscraper.hidden = !showSky;
      if (showSky && !skyscraper.querySelector("iframe")) {
        mount(skyscraper, "adsterra-160x600", 160, 600);
      }
      if (!showSky) {
        var skyLabel = skyscraper.querySelector(".ad-slot__label");
        skyscraper.innerHTML = "";
        if (skyLabel) skyscraper.appendChild(skyLabel);
      }
    }
  }

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 150);
  });

  render();
})();
