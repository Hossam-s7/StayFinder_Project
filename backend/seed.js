// npm run seed
// Puts the 12 stays and 8 reviews of data.js in the database.
//
// It can be run many times without making duplicates: each stay is searched by
// its name, then updated if it exists or added if it does not ("upsert").
// Stays added from the Manage page and all booking requests are kept.

const mongoose = require("mongoose");
const { connectDB } = require("./config/db");
const Stay = require("./models/Stay");
const Review = require("./models/Review");
const { stays, reviews } = require("./data");

async function seed() {
  await connectDB();

  for (const stay of stays) {
    await Stay.updateOne({ name: stay.name }, { $set: stay }, { upsert: true, runValidators: true });
  }

  for (const [index, review] of reviews.entries()) {
    await Review.updateOne({ order: index + 1 }, { $set: review }, { upsert: true, runValidators: true });
  }

  console.log("Seed finished. Stays in the database: " + (await Stay.countDocuments()) +
              ", reviews: " + (await Review.countDocuments()));
}

seed()
  .catch(function (error) {
    console.error("Seed failed: " + error.message);
    console.error("Check that MongoDB is running and that MONGODB_URI is correct.");
    process.exitCode = 1;
  })
  .finally(function () {
    return mongoose.disconnect();
  });
