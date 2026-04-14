import { Router } from "express"
import upload from "../middlewares/multer.js";
import auth from "../middlewares/auth.js";
import { createProduct, deleteProducts, getAllFeaturedProducts, getAllProducts, getAllProductsByCatId, getAllProductsByCatName, getAllProductsByPrice, getAllProductsByRating, getAllProductsBySubCatId, getAllProductsBySubCatName, getAllProductsByThirdSubCatId, getAllProductsByThirdSubCatName, getProduct, getProductsCount, removeImageFromCloudinary, updateProduct, uploadImages } from "../controllers/product_controller.js";

const productRouter = Router()
productRouter.post("/uploadImages", auth, upload.array('images'), uploadImages)
productRouter.post("/create", auth, createProduct)
productRouter.get("/getAllProducts", getAllProducts)
productRouter.get("/getAllProductsByCatId/:id", getAllProductsByCatId)
productRouter.get("/getAllProductsByCatName/:id", getAllProductsByCatName)
productRouter.get("/getAllProductsBySubCatId/:id", getAllProductsBySubCatId)
productRouter.get("/getAllProductsBySubCatName/:id", getAllProductsBySubCatName)
productRouter.get("/getAllProductsByThirdSubCatId/:id", getAllProductsByThirdSubCatId)
productRouter.get("/getAllProductsByThirdSubCatName/:id", getAllProductsByThirdSubCatName)
productRouter.get("/getAllProductsByPrice", getAllProductsByPrice)
productRouter.get("/getAllProductsByRating", getAllProductsByRating)
productRouter.get("/getProductsCount", getProductsCount)
productRouter.get("/getAllFeaturedProducts", getAllFeaturedProducts)
productRouter.delete("/:id", auth, deleteProducts)
productRouter.get("/:id", getProduct)
productRouter.delete("/:id", auth, removeImageFromCloudinary)
productRouter.put("/updateProduct/:id", auth, updateProduct)




export default productRouter;