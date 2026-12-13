"use strict";

(function () {
  /* ---------- FAQ accordion (one panel open at a time) ---------- */
  document.querySelectorAll("[data-accordion]").forEach(function (accordion) {
    var triggers = accordion.querySelectorAll(".accordion__trigger");

    function setOpen(trigger, open) {
      var panel = document.getElementById(trigger.getAttribute("aria-controls"));
      trigger.setAttribute("aria-expanded", String(open));
      if (panel) panel.hidden = !open;
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener("click", function () {
        var willOpen = trigger.getAttribute("aria-expanded") !== "true";
        triggers.forEach(function (t) { setOpen(t, false); });
        setOpen(trigger, willOpen);
      });

      trigger.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowDown") next = triggers[(index + 1) % triggers.length];
        else if (e.key === "ArrowUp") next = triggers[(index - 1 + triggers.length) % triggers.length];
        else if (e.key === "Home") next = triggers[0];
        else if (e.key === "End") next = triggers[triggers.length - 1];
        if (next) {
          e.preventDefault();
          next.focus();
        }
      });
    });
  });

  /* ---------- Testimonial carousel ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
    var slides = carousel.querySelectorAll("[data-slide]");
    var prev = carousel.querySelector("[data-prev]");
    var next = carousel.querySelector("[data-next]");
    var current = 0;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.hidden = i !== current;
        slide.setAttribute("aria-label", (i + 1) + " of " + slides.length);
      });
    }

    if (slides.length < 2) {
      [prev, next].forEach(function (btn) { if (btn) btn.setAttribute("aria-disabled", "true"); });
    }

    function go(step) {
      if (slides.length < 2) return;
      show(current + step);
    }

    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });
    show(0);
  });

  /* ---------- Contact form validation ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector("[data-form-status]");
    var messages = {
      name: "Please enter your name.",
      phone: "Please enter a valid phone number.",
      email: "Please enter a valid email address."
    };

    function validate(input) {
      var error = document.getElementById(input.id + "-error");
      var valid = input.checkValidity();
      input.setAttribute("aria-invalid", String(!valid));
      if (error) error.textContent = valid ? "" : messages[input.name];
      return valid;
    }

    var required = form.querySelectorAll("input[required]");
    required.forEach(function (input) {
      input.addEventListener("blur", function () { if (input.value) validate(input); });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") validate(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      required.forEach(function (input) {
        if (!validate(input) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        status.textContent = "";
        firstInvalid.focus();
        return;
      }
      // No backend endpoint has been provided yet; hook the submission in here.
      form.reset();
      required.forEach(function (input) { input.removeAttribute("aria-invalid"); });
      status.textContent = "Thank you! Our team will get in touch with you shortly.";
    });
  }
})();
