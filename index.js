// setup our environment variables
import "dotenv/config";

// bring in express
import express from "express";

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

// start the server
app.listen(port, () => {
  console.log("Listening on port: " + port);
});