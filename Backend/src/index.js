import "dotenv/config";
import express from "express";
import app from "./server.js";
import userRoutes from "./router/user.route.js";
import adminRoutes from "./router/admin.route.js";
import sellerRoutes from "./router/seller.route.js";
import cors from 'cors'
import dbConfig from "./confiq/dbConfig.js";
import { BestSoldBook, getProductDetails ,getSpecificProduct} from "./controller/getProducts.js";

app.use(express.json());
app.use('/uploads',express.static('src/uploads'))
app.use(cors())

// Routes
app.use('/api/v1/user',userRoutes);
app.use('/api/v1/admin',adminRoutes);
app.use('/api/v1/seller',sellerRoutes);
app.use('/api/v1/bestseller',BestSoldBook)
app.get('/api/v1/products',getProductDetails)
app.get('/api/v1/product/:id',getSpecificProduct)

// Connections
app.listen(process.env.PORT, async () => {
  console.log(`Server running on port : http://localhost:${process.env.PORT}`);
  try {
    await dbConfig.authenticate();
    console.log("DB connected");

    dbConfig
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
