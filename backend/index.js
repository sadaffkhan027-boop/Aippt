const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();
const db = require("./connection");

const app = express();
const PORT = process.env.PORT || 5000;

/*MIDDLEWARE*/
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json());

/*ROUTES IMPORT*/
const userRoute = require("./router/UserRouter");
const generateRoute = require("./router/GenerateRoute");
const pptRoute = require("./router/pptRoute");
const unsplashRoute = require("./router/UnsplashRouter");
const pexelsRoute = require("./router/PexelsRouter");
const presentationRoute = require("./router/PresentationRouter");

/*ROUTES USE*/
app.use("/api/users", userRoute);
app.use("/api", generateRoute);
app.use("/api", pptRoute);
app.use("/api", unsplashRoute);
app.use("/api/pexels", pexelsRoute);
app.use("/api/presentations", presentationRoute);

/*TEST ROUTES*/
app.get("/", (req, res) => {
  res.send("Backend running"); 
});

app.get("/api/test", (req, res) => {
  res.json({ message: "API working" });
});

/*GLOBAL ERROR HANDLER*/
app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR:", err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

/*START SERVER*/
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

db.connection.on('error', (err) => {
  console.error('DB Error:', err);
});