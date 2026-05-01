const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const dns = require("dns");

const authRoutes = require("./routes/authRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const { seedServicesIfEmpty } = require("./controllers/serviceController");

dotenv.config();

// DNS fallback for networks that block SRV lookups from default resolver.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Beauty Parlour Management System API is running.");
});

app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      // If DB name is missing in URI, this keeps our project DB consistent.
      dbName: "beauty_parlour_db",
      // Helps in some networks by preferring IPv4 DNS resolution.
      family: 4,
      serverSelectionTimeoutMS: 15000,
    });
    console.log("MongoDB connected.");

    // Seed starter services so beginners can run project quickly.
    await seedServicesIfEmpty();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    if (error.message.includes("querySrv ECONNREFUSED")) {
      console.error(
        "Atlas DNS lookup failed. Check internet, DNS settings, and Atlas IP Access List."
      );
    }
    process.exit(1);
  }
};

startServer();
