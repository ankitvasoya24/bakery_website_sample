/* Contact page: enquiry form (validation + WhatsApp / email hand-off) and FAQ accordion.
   There is no backend: a valid enquiry is turned into a pre-filled WhatsApp (or email) message to the
   demo contact in js/site-data.js, so the visitor can review it before sending. */
(function () {
  var form = document.getElementById("enquiry-form");
  var success = document.getElementById("form-success");
  var D = window.SITE_DATA;

  /* ----------------------------- form ----------------------------- */
  var dateInput = document.getElementById("f-date");
  if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);

  function field(id) { return document.getElementById(id); }
  function setError(inputId, errId, text) {
    var input = field(inputId), err = field(errId);
    err.textContent = text || "";
    input.classList.toggle("is-invalid", !!text);
    if (text) input.setAttribute("aria-describedby", errId); else input.removeAttribute("aria-describedby");
    input.setAttribute("aria-invalid", text ? "true" : "false");
    return !text;
  }

  function validate() {
    var name = field("f-name").value.trim();
    var phone = field("f-phone").value.trim();
    var email = field("f-email").value.trim();
    var message = field("f-message").value.trim();
    var ok = true, first = null;
    function mark(valid, id) { if (!valid) { ok = false; if (!first) first = field(id); } }
    mark(setError("f-name", "e-name", name.length < 2 ? "Please enter your name." : ""), "f-name");
    var digits = phone.replace(/\D/g, "");
    mark(setError("f-phone", "e-phone", !/^[+()\d\s.-]+$/.test(phone) || digits.length < 7 || digits.length > 15 ? "Enter a valid phone number (7–15 digits)." : ""), "f-phone");
    mark(setError("f-email", "e-email", email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "That email address doesn't look right." : ""), "f-email");
    mark(setError("f-message", "e-message", message.length < 10 ? "Please tell us a little more (at least 10 characters)." : ""), "f-message");
    if (first) first.focus();
    return ok;
  }

  function buildMessage() {
    var v = function (id) { return field(id).value.trim(); };
    var lines = ["Hi " + D.shortName + "! I'd like to enquire about an order.", "", "Name: " + v("f-name"), "Phone: " + v("f-phone")];
    if (v("f-email")) lines.push("Email: " + v("f-email"));
    if (v("f-occasion")) lines.push("Occasion: " + v("f-occasion"));
    if (v("f-date")) lines.push("Date needed: " + v("f-date"));
    lines.push("", v("f-message"));
    return lines.join("\n");
  }

  function mailUrl(text) {
    return "mailto:" + D.email + "?subject=" + encodeURIComponent("Order enquiry – " + field("f-name").value.trim()) + "&body=" + encodeURIComponent(text);
  }

  if (form) {
    ["f-name", "f-phone", "f-email", "f-message"].forEach(function (id) {
      field(id).addEventListener("input", function () { if (field(id).classList.contains("is-invalid")) validate(); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;
      var text = buildMessage();
      var wa = Site.whatsappUrl(text);
      field("success-wa").href = wa;
      field("success-mail").href = mailUrl(text);
      form.hidden = true;
      success.hidden = false;
      success.focus();
      window.open(wa, "_blank", "noopener");
    });

    document.getElementById("send-email").addEventListener("click", function () {
      if (!validate()) return;
      window.location.href = mailUrl(buildMessage());
    });

    document.getElementById("success-edit").addEventListener("click", function () {
      success.hidden = true;
      form.hidden = false;
      field("f-name").focus();
    });
  }

  /* ------------------------------ FAQ ------------------------------ */
  var items = Array.prototype.slice.call(document.querySelectorAll(".faq2__item"));
  function setOpen(item, open) {
    item.classList.toggle("is-open", open);
    item.querySelector(".faq2__q").setAttribute("aria-expanded", open ? "true" : "false");
    item.querySelector(".faq2__a").hidden = !open;
  }
  items.forEach(function (item) {
    item.querySelector(".faq2__q").addEventListener("click", function () {
      var wasOpen = item.classList.contains("is-open");
      items.forEach(function (other) { setOpen(other, false); });
      if (!wasOpen) setOpen(item, true);
    });
  });
})();
