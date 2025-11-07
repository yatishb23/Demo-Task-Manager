require("dotenv").config();
require("express-async-errors"); 
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");
const errorHandler=require("./middlewares/errorHandler")
const setupSwagger = require("./swagger");

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

connectDB(process.env.MONGO_URI);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send({ message: "Express + MongoDB API running", version: "v1" });
});

// Swagger UI
setupSwagger(app);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
