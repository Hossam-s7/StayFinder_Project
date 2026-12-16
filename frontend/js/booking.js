// Booking form: POST /api/booking-requests
// booking.html?stay=ID opens the form with that stay already chosen.

const area = document.getElementById("booking-area");
const form = document.getElementById("booking-form");
const summary = document.getElementById("summary");
const formError = document.getElementById("form-error");
const { stayId, checkIn, checkOut } = form.elements;

let stays = [];

// a Date as "2026-12-16" in the visitor's own time zone (the format of date inputs)
function dayText(date) {
  const two = (number) => String(number).padStart(2, "0");
  return date.getFullYear() + "-" + two(date.getMonth() + 1) + "-" + two(date.getDate());
}

function dayAfter(text) {
  const [year, month, day] = text.split("-").map(Number);
  return dayText(new Date(year, month - 1, day + 1));
}

const today = dayText(new Date());
checkIn.min = today;
checkOut.min = dayAfter(today);


// ---------- summary box ----------

function showSummary() {
  const stay = stays.find((item) => item._id === stayId.value);

  if (!stay) {
    summary.innerHTML = '<div class="summary__body"><h2>Your stay</h2><p>Choose a stay to see its price here.</p></div>';
    return;
  }

  const nights = checkIn.value && checkOut.value ? nightsBetween(checkIn.value, checkOut.value) : 0;
  const rows = nights > 0
    ? `<dt>Nights</dt><dd>${nights}</dd>
       <dt class="total">Estimated total</dt><dd class="total">${money(nights * stay.pricePerNight)}</dd>`
    : "<dt>Nights</dt><dd>Choose your dates</dd>";

  summary.innerHTML = `
    <img src="${safe(stay.imageUrl)}" alt="">
    <div class="summary__body">
      <h2>${safe(stay.name)}</h2>
      <p>${safe(stay.location)} · ${safe(stay.category)}</p>
      <dl><dt>Price per night</dt><dd>${money(stay.pricePerNight)}</dd>${rows}</dl>
    </div>`;
}

form.addEventListener("input", function (event) {
  // check-out can't be before the day after check-in
  if (event.target === checkIn && checkIn.value) {
    checkOut.min = dayAfter(checkIn.value);
    if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = checkOut.min;
  }
  showSummary();
});


// ---------- validation ----------
// The same rules are checked again by the server (models/BookingRequest.js).

function findMistakes(data) {
  const mistakes = {};

  if (!data.stayId) mistakes.stayId = "Please choose a stay.";
  if (data.guestName.length < 3) mistakes.guestName = "Please write your name (3 letters or more).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) mistakes.email = "Email must look like name@example.com.";

  if (!data.checkIn) mistakes.checkIn = "Please choose a check-in date.";
  else if (data.checkIn < today) mistakes.checkIn = "Check-in can't be in the past.";

  if (!data.checkOut) mistakes.checkOut = "Please choose a check-out date.";
  else if (data.checkOut <= data.checkIn) mistakes.checkOut = "Check-out must be after check-in.";

  if (!Number.isInteger(data.guests) || data.guests < 1 || data.guests > 10) {
    mistakes.guests = "Choose between 1 and 10 guests.";
  }
  return mistakes;
}


// ---------- send ----------

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  formError.hidden = true;

  const data = Object.fromEntries(new FormData(form));
  data.guestName = data.guestName.trim();
  data.email = data.email.trim();
  data.guests = Number(data.guests);

  if (showFieldErrors(form, findMistakes(data))) return;

  const button = form.querySelector("[type=submit]");
  button.disabled = true; // a double click must not send two requests

  try {
    showSuccess(await api.addBookingRequest(data));
  } catch (error) {
    if (!showFieldErrors(form, error.fields)) {
      formError.textContent = error.message;
      formError.hidden = false;
    }
  } finally {
    button.disabled = false;
  }
});

function showSuccess(request) {
  area.classList.remove("booking");
  area.innerHTML = `
    <div class="state" role="status">
      <h2>Your request was sent</h2>
      <p>${safe(request.stayName)}, ${dateText(request.checkIn)} to ${dateText(request.checkOut)},
         ${plural(request.guests, "guest")}. The host will answer at ${safe(request.email)}.</p>
      <a class="button" href="booking-requests.html">See all requests</a>
    </div>`;
  window.scrollTo(0, 0);
}


// ---------- start ----------

async function start() {
  try {
    stays = await api.getStays();
    stayId.innerHTML = '<option value="">Choose a stay</option>' + stays.map((stay) =>
      `<option value="${stay._id}">${safe(stay.name)} (${safe(stay.location)})</option>`).join("");

    if (stays.some((stay) => stay._id === param("stay"))) stayId.value = param("stay");
    showSummary();
  } catch (error) {
    area.classList.remove("booking");
    showState(area, "error", "The form could not be loaded", error.message, function () { location.reload(); });
  }
}

showSummary();
start();
