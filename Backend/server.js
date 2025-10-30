require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const setupRoutes = require("./routes/setupRoutes");

const app = express();
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5173'],
  credentials: true
}));

setupRoutes(app);

app.get('/', (req, res) => {
  res.status(200).json({ message: 'API is running' });
});

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB(); 
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

start();