require("dotenv").config();
const express = require("express");
const cors = require("cors");

const leadRoutes = require("./routes/lead.route");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use("/api", leadRoutes);

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
