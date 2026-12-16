// Details page: stay-details.html?id=...  ->  GET /api/stays/:id

const details = document.getElementById("details");

function showStay(stay) {
  document.title = stay.name + " | StayFinder";

  details.innerHTML = `
    <article class="details">
      <img class="details__photo" src="${safe(stay.imageUrl)}" alt="${safe(stay.name)}">
      <div>
        <p class="kicker">${safe(stay.category)}</p>
        <h1>${safe(stay.name)}</h1>
        <p>${safe(stay.location)}, Egypt · <span class="rating">${ratingText(stay.rating)}</span></p>

        <h2>About this stay</h2>
        <p class="details__text">${safe(stay.description)}</p>

        <h2>Amenities</h2>
        ${stay.amenities.length
          ? '<ul class="amenities">' + stay.amenities.map((item) => "<li>" + safe(item) + "</li>").join("") + "</ul>"
          : "<p>The host has not added a list yet.</p>"}
      </div>

      <aside class="panel price-box">
        <p class="price"><b>${money(stay.pricePerNight)}</b> per night</p>
        <a class="button" href="booking.html?stay=${stay._id}">Request to book</a>
        <small>You choose the dates on the next page. Nothing is paid now.</small>
      </aside>
    </article>`;
}

async function load() {
  showState(details, "loading");
  try {
    showStay(await api.getStay(param("id")));
  } catch (error) {
    // 400 = the id is not valid, 404 = no stay has this id
    if (error.status === 400 || error.status === 404) {
      showState(details, "empty", "We can't find this stay", "It may have been removed. Go back to the list to choose another one.");
    } else {
      showState(details, "error", "The stay could not be loaded", error.message, load);
    }
  }
}

if (param("id")) {
  load();
} else {
  showState(details, "empty", "No stay was chosen", "Open a stay from the list to see its details.");
}
