// The only file that talks to the back-end.
// Every page uses these functions instead of writing fetch() again.
//
//   const stays = await api.getStays({ category: "Villa" });
//
// If the server answers with an error, the function throws an Error with:
//   error.message  a sentence we can show to the visitor
//   error.status   400, 404, 500 ... (0 = the server can't be reached)
//   error.fields   { email: "Email must look like ..." }

async function request(method, path, body) {
  let response;

  try {
    response = await fetch("/api" + path, {
      method: method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw makeError("We can't reach the server. Check that it is running, then try again.", 0);
  }

  const data = await response.json().catch(function () { return null; });

  // fetch() does not throw on 400 or 500, so we check it ourselves
  if (!response.ok || data === null) {
    throw makeError(data?.error || "Unexpected answer from the server.", response.status, data?.fields);
  }
  return data;
}

function makeError(message, status, fields) {
  return Object.assign(new Error(message), { status: status, fields: fields || {} });
}

const api = {
  // filters: { category, location, search, maxPrice, featured, sort } - empty ones are skipped
  getStays(filters = {}) {
    const used = Object.entries(filters).filter(function ([, value]) { return value !== ""; });
    const query = new URLSearchParams(used).toString();
    return request("GET", "/stays" + (query ? "?" + query : ""));
  },
  getStay(id) { return request("GET", "/stays/" + encodeURIComponent(id)); },
  addStay(stay) { return request("POST", "/stays", stay); },
  updateStay(id, stay) { return request("PUT", "/stays/" + encodeURIComponent(id), stay); },
  deleteStay(id) { return request("DELETE", "/stays/" + encodeURIComponent(id)); },

  getBookingRequests() { return request("GET", "/booking-requests"); },
  addBookingRequest(booking) { return request("POST", "/booking-requests", booking); },

  getReviews() { return request("GET", "/reviews"); }
};
