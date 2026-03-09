import "dotenv/config";
import express from "express";
import dbConfiq from "./confiq/dbConfig.js";

// initialize 
const app = express();

app.use(express.json());

// Routes
app.get("/", (req, res) => {
  console.log("Home");
  res.send("Home");
});

// Connections
app.listen(process.env.PORT, async () => {
  console.log(`Server running on port : https://localhost:${process.env.PORT}`);
  try {
    await dbConfiq.authenticate();
    console.log("DB connected");

    dbConfiq
      .sync()
      .then(() => {
        console.log("Database table created");
      })
      .catch((error) => {
        console.error("An error occurred:", error);
      });

  } catch (error) {
    console.log(error);
  }
});
