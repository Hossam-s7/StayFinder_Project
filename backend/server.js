// npm run dev
// The StayFinder server. It does two jobs:
//   1. answers the API requests (/api/...)
//   2. sends the pages of the frontend folder, so one address opens everything

const path = require("path");
const express = require("express");

const { PORT, connectDB } = require("./config/db");
const Stay = require("./models/Stay");
const BookingRequest = require("./models/BookingRequest");
const Review = require("./models/Review");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));


// ------------------------------------------------------------------ helpers

const STAY_FIELDS = ["name", "location", "category", "pricePerNight", "rating",
                     "description", "imageUrl", "amenities", "featured"];

const BOOKING_FIELDS = ["guestName", "email", "stayId", "checkIn", "checkOut", "guests", "message"];

// takes only the allowed fields from the request body, so nobody can send extra ones
function allowedFields(body, fields) {
  const result = {};
  for (const field of fields) {
    if (body && body[field] !== undefined) result[field] = body[field];
  }
  return result;
}

// an error with a status code; the error handler at the end of the file sends it
function httpError(status, message, fields) {
  const error = new Error(message);
  error.status = status;
  error.fields = fields;
  return error;
}

// middleware for every route with :id -> 400 if the id can't be a MongoDB id
function checkId(req, res, next) {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
    throw httpError(400, "Invalid id. A MongoDB id has 24 characters (0-9, a-f).");
  }
  next();
}

// makes a "contains this text" search, ignoring capital letters.
// special regex characters are escaped, so "(" is just a normal character
function contains(text) {
  return new RegExp(String(text).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
}


// ------------------------------------------------------------------ stays

const SORTS = {
  "price-low": { pricePerNight: 1 },
  "price-high": { pricePerNight: -1 },
  rating: { rating: -1 }
};

// GET /api/stays   optional: ?category= ?location= ?search= ?maxPrice= ?featured=true ?sort=
app.get("/api/stays", async (req, res) => {
  const { category, location, search, maxPrice, featured, sort } = req.query;
  const filter = {};

  if (category) filter.category = String(category);
  if (location) filter.location = contains(location);
  if (search) filter.$or = [{ name: contains(search) }, { location: contains(search) }];
  if (featured === "true") filter.featured = true;

  if (maxPrice) {
    if (!(Number(maxPrice) > 0)) throw httpError(400, "maxPrice must be a number above 0.");
    filter.pricePerNight = { $lte: Number(maxPrice) };
  }

  // _id is added last so the order is always the same when two values are equal
  const stays = await Stay.find(filter).sort({ ...SORTS[sort], _id: 1 });
  res.json(stays);
});

// GET /api/stays/:id
app.get("/api/stays/:id", checkId, async (req, res) => {
  const stay = await Stay.findById(req.params.id);
  if (!stay) throw httpError(404, "Stay not found.");
  res.json(stay);
});

// POST /api/stays
app.post("/api/stays", async (req, res) => {
  const stay = await Stay.create(allowedFields(req.body, STAY_FIELDS));
  res.status(201).json(stay);
});

// PUT /api/stays/:id
app.put("/api/stays/:id", checkId, async (req, res) => {
  const changes = allowedFields(req.body, STAY_FIELDS);
  if (Object.keys(changes).length === 0) throw httpError(400, "Send at least one field to update.");

  const stay = await Stay.findById(req.params.id);
  if (!stay) throw httpError(404, "Stay not found.");

  stay.set(changes);
  await stay.save(); // save() checks the rules of the model again
  res.json(stay);
});

// DELETE /api/stays/:id
app.delete("/api/stays/:id", checkId, async (req, res) => {
  const stay = await Stay.findByIdAndDelete(req.params.id);
  if (!stay) throw httpError(404, "Stay not found.");
  res.json({ message: "Stay deleted.", stay });
});


// ------------------------------------------------------------------ booking requests

// today as "2026-12-16" in the server's own time zone
function todayText() {
  const now = new Date();
  const two = (number) => String(number).padStart(2, "0");
  return now.getFullYear() + "-" + two(now.getMonth() + 1) + "-" + two(now.getDate());
}

// GET /api/booking-requests   (newest first)
app.get("/api/booking-requests", async (req, res) => {
  res.json(await BookingRequest.find().sort({ createdAt: -1 }));
});

// POST /api/booking-requests
app.post("/api/booking-requests", async (req, res) => {
  const request = new BookingRequest(allowedFields(req.body, BOOKING_FIELDS));

  // status and stayName are never taken from the visitor
  const stay = request.stayId ? await Stay.findById(request.stayId) : null;
  request.stayName = stay ? stay.name : "-";

  await request.validate(); // missing or wrong field -> 400 with a message for each field
  if (!stay) throw httpError(404, "The selected stay was not found.", { stayId: "This stay no longer exists." });

  if (request.checkIn.toISOString().slice(0, 10) < todayText()) {
    throw httpError(400, "Please check the highlighted fields.", { checkIn: "Check-in can't be in the past." });
  }

  await request.save();
  res.status(201).json(request);
});


// ------------------------------------------------------------------ reviews

// GET /api/reviews   (the slider of the landing page)
app.get("/api/reviews", async (req, res) => {
  res.json(await Review.find().sort({ order: 1 }));
});


// ------------------------------------------------------------------ errors

// an /api address that doesn't exist
app.use("/api", (req) => {
  throw httpError(404, "API route not found: " + req.method + " " + req.originalUrl);
});

// Every error ends here. Express 5 also sends the errors of async routes here.
// Answer: { "error": "message", "fields": { "fieldName": "message" } }
app.use((error, req, res, next) => {
  // Mongoose: a required field is missing or a value breaks a rule
  if (error.name === "ValidationError") {
    const fields = {};
    for (const [name, problem] of Object.entries(error.errors)) {
      fields[name] = problem.name === "CastError" ? "This value is not valid." : problem.message;
    }
    return res.status(400).json({ error: "Please check the highlighted fields.", fields });
  }

  // our own httpError, or Express itself (for example a body that is not valid JSON)
  if (error.status >= 400 && error.status < 500) {
    const message = error.type === "entity.parse.failed" ? "The body is not valid JSON." : error.message;
    return res.status(error.status).json({ error: message, fields: error.fields });
  }

  console.error(error);
  res.status(500).json({ error: "Something went wrong on the server." });
});


// ------------------------------------------------------------------ start

connectDB()
  .then(() => {
    app.listen(PORT, (error) => {
      if (error) {
        console.error("Can't use port " + PORT + ": " + error.message);
        console.error("Close the other program, or change PORT in backend/.env");
        process.exit(1);
      }
      console.log("StayFinder is ready: http://localhost:" + PORT);
    });
  })
  .catch((error) => {
    console.error("Can't connect to MongoDB: " + error.message);
    console.error("Start MongoDB, or check MONGODB_URI in backend/.env");
    process.exit(1);
  });
