// Listing page: GET /api/stays with the filters of the form.
// The filters are also written in the address bar, so a filtered page can be
// shared or refreshed: stays.html?category=Villa&maxPrice=8000

const form = document.getElementById("filters");
const results = document.getElementById("results");
const count = document.getElementById("count");

let lastSearch = 0; // number of the newest search

function readFilters() {
  return Object.fromEntries(new FormData(form)); // { search: "", location: "Cairo", ... }
}

function stayCard(stay) {
  return `
    <a class="stay-card" href="stay-details.html?id=${stay._id}">
      <img src="${safe(stay.imageUrl)}" alt="${safe(stay.name)}" loading="lazy" width="400" height="300">
      <div class="stay-card__body">
        <h2>${safe(stay.name)}</h2>
        <p class="stay-card__place">${safe(stay.location)} · ${safe(stay.category)}</p>
        <p class="stay-card__row">
          <span class="price"><b>${money(stay.pricePerNight)}</b> / night</span>
          <span class="rating">${ratingText(stay.rating)}</span>
        </p>
      </div>
    </a>`;
}

async function search() {
  const number = ++lastSearch;
  const filters = readFilters();

  const used = Object.entries(filters).filter(([, value]) => value !== "");
  history.replaceState(null, "", "?" + new URLSearchParams(used));

  try {
    const stays = await api.getStays(filters);
    if (number !== lastSearch) return; // a newer search was sent, so this answer is old

    count.textContent = plural(stays.length, "stay") + " found";
    if (stays.length === 0) {
      showState(results, "empty", "No stays match these filters", "Try another place, or clear the filters to see everything.");
    } else {
      results.innerHTML = '<div class="stay-grid">' + stays.map(stayCard).join("") + "</div>";
    }
  } catch (error) {
    if (number !== lastSearch) return;
    count.textContent = "";
    showState(results, "error", "The stays could not be loaded", error.message, start);
  }
}

// the Location list is made from the stays that are really in the database
async function fillLocations() {
  const stays = await api.getStays();
  const places = [...new Set(stays.map((stay) => stay.location))].sort();

  form.elements.location.innerHTML = '<option value="">Anywhere</option>' +
    places.map((place) => `<option>${safe(place)}</option>`).join("");
}

// wait until the visitor stops typing for 250 ms, then search once
let timer;
form.addEventListener("input", function () {
  clearTimeout(timer);
  timer = setTimeout(search, 250);
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  search();
});

form.addEventListener("reset", function () {
  setTimeout(search); // after the browser has emptied the fields
});

async function start() {
  showState(results, "loading");
  try {
    await fillLocations();
    for (const name of ["search", "location", "category", "maxPrice", "sort"]) {
      if (param(name)) form.elements[name].value = param(name);
    }
    // an unknown value in the address leaves a list with nothing selected
    for (const list of form.querySelectorAll("select")) {
      if (list.selectedIndex === -1) list.selectedIndex = 0;
    }
  } catch { /* search() shows the error */ }
  search();
}

start();
