const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const authRoutes = require("./routes/auth"); 
const poultryRoutes = require("./routes/poultryRecords");

dotenv.config();
const app = express();

// Configure CORS options to explicitly allow the frontend's origin (port 3000)
const corsOptions = {
    origin: 'http://localhost:3000', // ✅ Fix: Explicitly allow the React frontend URL
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
    optionsSuccessStatus: 204
};

// ---------- Middleware ----------
// Use the configured CORS middleware instead of the default unconfigured version
app.use(cors(corsOptions)); 
app.use(express.json());   // Parse JSON bodies

// ---------- Routes ----------
app.use("/api/auth", authRoutes); 
app.use("/api/poultry", poultryRoutes);

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// ---------- MongoDB Connection & Server Start ----------
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
