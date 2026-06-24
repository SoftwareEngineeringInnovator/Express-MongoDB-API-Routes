# Express & MongoDB API Routes

This project is a practice lab for building RESTful API routes using **Express**, **MongoDB**, and the **MongoDB Node.js driver**.

The goal of this lab was to move from writing MongoDB shell queries to creating API routes that can be tested using **Thunder Client** in Visual Studio Code.

The API connects to the `sample_airbnb` database and works with the `listingsAndReviews` collection.

## Technologies Used

* Node.js
* Express.js
* MongoDB
* MongoDB Node.js Driver
* dotenv
* Thunder Client
* Git and GitHub
* Visual Studio Code

## Project Setup

The project uses environment variables to keep the MongoDB connection string private.

The `.env` file should include:

```bash
MONGO_URI=your_mongodb_connection_string_here
```

The `.env` file is not pushed to GitHub because it is included in `.gitignore`.

```bash
.env
node_modules
```

## Install Dependencies

After cloning or downloading the project, run:

```bash
npm install
```

This installs the required packages:

```bash
express
mongodb
dotenv
```

## Run the Server

Start the server with:

```bash
npm start
```

The server should run on:

```bash
http://localhost:3000
```

If everything is working, the terminal should show:

```bash
MongoDB Connected
Listening on port: 3000
```

## Test Route

You can test the main route in Thunder Client or the browser:

```bash
GET http://localhost:3000/
```

Expected response:

```json
{
  "message": "Express and MongoDB API Routes server is running"
}
```

## API Routes

### Part 1: Core CRUD Operations

#### Get Apartment Listings

```bash
GET /api/listings/apartments
```

Finds all listings where `property_type` is `"Apartment"`.

#### Get Budget Listings

```bash
GET /api/listings/budget
```

Finds listings where the price is less than `200`.

#### Get Family Size Listings

```bash
GET /api/listings/family-size
```

Finds listings where `accommodates` is greater than or equal to `4`.

#### Update House Rules

```bash
PUT /api/listings/:id/rules
```

Updates the `house_rules` field for one listing.

Example JSON body:

```json
{
  "house_rules": "No smoking. No parties. Please respect the neighbors."
}
```

#### Increase Cleaning Fee

```bash
PUT /api/listings/:id/increase-cleaning
```

Increases the `cleaning_fee` by `20` for a specific listing.

#### Delete Listing by ID

```bash
DELETE /api/listings/:id
```

Deletes one listing from the database using the listing ID.

---

### Part 2: Query Parameters, Operators & Modifiers

#### Recent Reviews

```bash
GET /api/listings/recent-reviews
```

Finds listings where `last_review` is after January 1st, 2019.

#### Total Listings Count

```bash
GET /api/listings/count
```

Returns the total number of listings in the collection.

Example response:

```json
{
  "totalListings": 5554
}
```

#### Multi-Bed Listings Count

```bash
GET /api/listings/count/multi-bed
```

Counts listings where the `beds` field is greater than `1`.

Example response:

```json
{
  "beds": "more than 1",
  "count": 2813
}
```

#### Increase Review Count

```bash
PATCH /api/listings/:id/review-count
```

Increments the `number_of_reviews` field by `1` for a specific listing.

#### Reduce Availability

```bash
PATCH /api/listings/reduce-availability
```

Decrements the `availability_365` field by `1` for all listings in the collection.

#### Search by Property Type

```bash
GET /api/listings/search-type
```

Uses `$or` to find listings where `property_type` is either `"Apartment"` or `"Condominium"`.

#### Advanced Search

```bash
GET /api/listings/search-advanced
```

Uses `$and` to find listings where:

* `price` is less than `200`
* `bedrooms` is greater than or equal to `2`

#### Cheapest Listings

```bash
GET /api/listings/cheapest
```

Returns the first `5` listings sorted by price from lowest to highest.

#### Large Capacity Listings

```bash
GET /api/listings/large-capacity
```

Finds listings where `accommodates` is greater than `2`, limited to `10` results.

## Testing

All routes were tested using **Thunder Client** inside Visual Studio Code.

Example test:

```bash
GET http://localhost:3000/api/listings/apartments
```

Most successful GET requests return:

```bash
Status: 200 OK
```

Update routes return MongoDB result objects with fields like:

```json
{
  "acknowledged": true,
  "matchedCount": 1,
  "modifiedCount": 1
}
```

## Important Notes

One important lesson from this lab was route order.

Specific routes like this:

```bash
/api/listings/count
/api/listings/search-advanced
/api/listings/large-capacity
```

must be placed before dynamic routes like this:

```bash
/api/listings/:id
```

If the dynamic route is placed too early, Express may treat route names like `count` or `search-advanced` as an ID.

Another lesson was checking route spelling carefully. Small typos like `serach-advanced` or `large-capcity` can cause the route to return a 404 error.

## GitHub Reminder

The `.env` file should never be pushed to GitHub.

Before pushing, check:

```bash
git status
git ls-files .env
```

If `git ls-files .env` returns nothing, the `.env` file is not being tracked.

## Author

Fredy Chilito
Software Engineering Student
Created as part of the Per Scholas Software Engineering Program.
Project: Express & MongoDB API Routes
