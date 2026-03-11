import "dotenv/config";
import express from "express";
import app from "./server.js";
import dbConfiq from "./confiq/dbConfig.js";
import userRoutes from "./router/user.route.js";
import adminRoutes from "./router/admin.route.js";

app.use(express.json());
app.use('/uploads',express.static('src/uploads'))

// Routes
app.use('/api/v1/user',userRoutes);
app.use('/api/v1/admin',adminRoutes)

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
