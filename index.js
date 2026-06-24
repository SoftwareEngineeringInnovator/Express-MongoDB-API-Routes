// setup our environment variables
import "dotenv/config";

// bring in express
import express from "express";

// bring in our database instance
import db from "./db.js";

// create our express app
const app = express();

// choose the port number for our local server
const port = 3000;

// parse incoming JSON data from Thunder Client
app.use(express.json());

// basic home route to test if the server is working
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Express and MongoDB API Routes server is running",
  });
});

// test route to confirm MongoDB is connected
app.get("/api/test-db", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const result = await collection.findOne();

  res.status(200).json(result);
});

// GET all listings where the property type is Apartment
app.get("/api/listings/apartments", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { property_type: "Apartment" };

  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET listings with a price less than or equal to 200
app.get("/api/listings/budget", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { price: { $lte: 200 } };

  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET listings that can fit a family or small group
app.get("/api/listings/family-size", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { accommodates: { $gte: 4 } };

  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET listings with more than 50 reviews
app.get("/api/listings/popular", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { number_of_reviews: { $gt: 50 } };

  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET listings that include Wifi as an amenity
app.get("/api/listings/wifi", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { amenities: "Wifi" };

  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET listings where the last review date is after January 1st, 2019
app.get("/api/listings/recent-reviews", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { last_review: { $gt: new Date("2019-01-01") } };

  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET count of listings with 2 or more beds
app.get("/api/listings/count/multi-bed", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { beds: { $gte: 1 } };

  const count = await collection.countDocuments(query);

  res.status(200).json({
    beds: "1 or more",
    count: count,
  });
});

// GET total number of listings
app.get("/api/listings/count", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const totalListings = await collection.countDocuments();

  res.status(200).json({
    totalListings: totalListings,
  });
});

// GET listings where property type is Apartment or Condominium
app.get("/api/listings/search-type", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = {
    $or: [
      { property_type: "Apartment" },
      { property_type: "Condominium" },
    ],
  };
  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET listings where price is less than 200 and bedrooms are 2 or more
app.get("/api/listings/search-advanced", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = {
    $and: [
      { price : { $lt: 200 } },
      { bedrooms: { $gte: 2} },
    ],
  };
  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET the first 5 listings sorted by price from lowest to highest
app.get("/api/listings/cheapest", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const result = await collection.find().sort({ price: 1}).limit(5).toArray();

  res.status(200).json(result);
});

// GET listings where accommodates is greater than 2 and limit to 10 results
app.get("/api/listings/large-capacity", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { accommodates: { $gt: 2 } };

  const result = await collection.find(query).limit(10).toArray();

  res.status(200).json(result);
});

// GET one listing by id
app.get("/api/listings/:id", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { _id: req.params.id };

  const result = await collection.findOne(query);

  if (result) {
    res.status(200).json(result);
  } else {
    res.status(404).json({ error: "No listing found with that id" });
  }
});

// PUT route for updating the house rules for one listing
app.put("/api/listings/:id/house-rules", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { _id: req.params.id };

  const updates = {
    $set: {
      house_rules: req.body.house_rules,
    },
  };

  const result = await collection.updateOne(query, updates);

  res.status(200).json(result);
});

// PUT route for updating the house rules for one listing
app.put("/api/listings/:id/rules", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { _id: req.params.id };

  const updates = {
    $set: {
      house_rules: req.body.house_rules,
    },
  };

  const result = await collection.updateOne(query, updates);

  res.status(200).json(result);
});

// PUT route for increasing the cleaning fee by 20
app.put("/api/listings/:id/increase-cleaning", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { _id: req.params.id };

  const updates = {
    $inc: {
      cleaning_fee: 20,
    },
  };

  const result = await collection.updateOne(query, updates);

  res.status(200).json(result);
});

// PATCH route for reducing availability by 1 for all listings
app.patch("/api/listings/reduce-availability", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = {};

  const updates = {
    $inc: {
      availability_365: -1,
    },
  };
  const result = await collection.updateMany(query, updates);

  res.status(200).json(result);
});

// PATCH route for increasing the review count by 1
app.patch("/api/listings/:id/review-count", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { _id: req.params.id };

  const updates = {
    $inc: {
      number_of_reviews: 1,
    },
  };
  const result = await collection.updateOne(query, updates);

  res.status(200).json(result);
})

// DELETE route for removing one listing by id
app.delete("/api/listings/:id", async (req, res) => {
  const collection = db.collection("listingsAndReviews");

  const query = { _id: req.params.id };

  const result = await collection.deleteOne(query);

  res.status(200).json(result);
});

// start the server
app.listen(port, () => {
  console.log("Listening on port: " + port);
});