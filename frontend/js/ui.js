// Small helpers used by more than one page.

const NO_PHOTO = "assets/images/no-photo.svg";

// Text from the database must never run as HTML, so the special
// characters are replaced before it goes inside innerHTML.
function safe(text) {
  const CODES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text ?? "").replace(/[&<>"']/g, function (char) { return CODES[char]; });
}

// 4200 -> "EGP 4,200"
function money(amount) {
  return "EGP " + Number(amount).toLocaleString("en-US");
}

// 4.8 -> "★ 4.8", 0 -> "Not rated yet"
function ratingText(rating) {
  return rating > 0 ? "★ " + rating.toFixed(1) : "Not rated yet";
}

// dates are saved at midnight UTC, so they are shown in UTC too
// (otherwise some countries would see the day before)
function dateText(value) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  });
}

function nightsBetween(checkIn, checkOut) {
  return Math.round((new Date(checkOut) - new Date(checkIn)) / (24 * 60 * 60 * 1000));
}

function plural(number, word) {
  return number + " " + word + (number === 1 ? "" : "s");
}

function param(name) {
  return new URLSearchParams(location.search).get(name) || "";
}


// ---------- loading / empty / error box ----------

// showState(box, "loading")
// showState(box, "empty", "No stays found", "Try other filters.")
// showState(box, "error", "Title", "Text", loadAgain)   -> adds a "Try again" button
function showState(box, type, title, text, retry) {
  box.innerHTML = type === "loading"
    ? '<div class="state" role="status"><span class="spinner"></span><p>Loading…</p></div>'
    : '<div class="state state--' + type + '"><h2>' + safe(title) + "</h2><p>" + safe(text) + "</p></div>";

  if (retry) {
    const button = document.createElement("button");
    button.className = "button";
    button.textContent = "Try again";
    button.addEventListener("click", retry);
    box.firstElementChild.append(button);
  }
}

// short message at the bottom of the screen
function toast(message) {
  document.querySelector(".toast")?.remove();

  const box = document.createElement("div");
  box.className = "toast";
  box.setAttribute("role", "status");
  box.textContent = message;
  document.body.append(box);
  setTimeout(function () { box.remove(); }, 4000);
}


// ---------- forms ----------

// Writes each message under its input. fields = { email: "message" }.
// Returns true if there was at least one message.
function showFieldErrors(form, fields) {
  form.querySelectorAll(".field__error").forEach(function (span) {
    const name = span.dataset.for;
    const input = form.elements[name];

    span.textContent = fields[name] || "";
    input.toggleAttribute("aria-invalid", Boolean(fields[name]));
  });

  const firstWrong = form.querySelector("[aria-invalid]");
  firstWrong?.focus();
  return Boolean(firstWrong);
}

// a message disappears as soon as its input is edited
document.addEventListener("input", function (event) {
  const span = event.target.form?.querySelector('.field__error[data-for="' + event.target.name + '"]');
  if (span) {
    span.textContent = "";
    event.target.removeAttribute("aria-invalid");
  }
});


// ---------- images ----------

// any photo that can't be loaded is replaced by "No photo available".
// "error" events don't bubble, so we listen in the capture phase (true)
document.addEventListener("error", function (event) {
  const image = event.target;
  if (image.tagName === "IMG" && !image.src.endsWith(NO_PHOTO)) {
    image.src = NO_PHOTO;
  }
}, true);


// ---------- phone menu (inner pages) ----------

document.querySelector(".menu-button")?.addEventListener("click", function () {
  const isOpen = document.querySelector(".site-nav").classList.toggle("is-open");
  this.setAttribute("aria-expanded", isOpen);
});
