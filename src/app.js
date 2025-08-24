require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./routes");

// Init Express App
const app = express();

// Allow multiple origins
const allowedOrigins = [
  "https://www.dashboard.globalminingfirm.org",
  "https://dashboard.globalminingfirm.org",
  "http://192.168.43.89:5173",
  "https://plainscapital.ammi.com.ng",
  "https://www.plainscapital.ammi.com.ng",
  "http://localhost:5173",
];

// Parse JSON Date
app.use(express.json());
// app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

// app.use(bodyParser.urlencoded({ extended: true }));

app.use(
  cors({
    credentials: true,
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    origin: function (origin, callback) {
      // Check if the request origin is in the list of allowed origins
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);

app.use("/api/v1", routes);

module.exports = app;
