import express from "express"

import authRoutes from "./user.routes.js";
import categoryRoutes from "./category_routes.js";
import productRoutes from "./product_routes.js";
import cartRoutes from "./cart_routes.js";
import myListRoutes from "./mylist_routes.js";




const router = express.Router();

router.use("/user", authRoutes);
router.use("/category", categoryRoutes);
router.use("/product", productRoutes);
router.use("/cart", cartRoutes);
router.use("/myList", myListRoutes);



export default router;