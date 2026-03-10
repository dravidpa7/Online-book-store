import "dotenv/config";
import express from "express";
import dbConfiq from "./confiq/dbConfig.js";
import userRoutes from "./router/user.route.js";

// initialize 
const app = express();

app.use(express.json());

// Routes
app.use('/api/v1/user',userRoutes);
app.get('/', (req, res) => {
    res.send('Hello, World!');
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
