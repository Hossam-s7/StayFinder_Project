// Requests page: GET /api/booking-requests

const box = document.getElementById("requests");

function requestRow(request) {
  return `
    <tr>
      <td data-label="Guest"><strong>${safe(request.guestName)}</strong><small>${safe(request.email)}</small></td>
      <td data-label="Stay">${safe(request.stayName)}${request.message ? "<small>“" + safe(request.message) + "”</small>" : ""}</td>
      <td data-label="Dates"><span class="number">${dateText(request.checkIn)}</span> –
        <span class="number">${dateText(request.checkOut)}</span>
        <small>${plural(nightsBetween(request.checkIn, request.checkOut), "night")}</small></td>
      <td data-label="Guests">${request.guests}</td>
      <td data-label="Status"><span class="status status--${safe(request.status)}">${safe(request.status)}</span></td>
    </tr>`;
}

async function load() {
  showState(box, "loading");
  try {
    const requests = await api.getBookingRequests();

    if (requests.length === 0) {
      showState(box, "empty", "No requests yet", "When a visitor sends the booking form, the request appears here.");
      return;
    }

    box.innerHTML = `
      <p class="result-count">${plural(requests.length, "request")}</p>
      <table class="table">
        <thead><tr><th>Guest</th><th>Stay</th><th>Dates</th><th>Guests</th><th>Status</th></tr></thead>
        <tbody>${requests.map(requestRow).join("")}</tbody>
      </table>`;
  } catch (error) {
    showState(box, "error", "The requests could not be loaded", error.message, load);
  }
}

load();
