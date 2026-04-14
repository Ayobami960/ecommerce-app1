import { Router } from "express"
import { createCategory, deleteCategory, getCategories, getCategoriesCount, getCategory, getSubCategoriesCount, removeImageFromCloudinary, updatedCategory, uploadImages } from "../controllers/category_controller.js";
import upload from "../middlewares/multer.js";
import auth from "../middlewares/auth.js";

const categoryRouter = Router()
categoryRouter.post("/uploadImages", auth, upload.array('images'), uploadImages)
categoryRouter.post("/create", auth, createCategory)
categoryRouter.get("/", auth, getCategories)
categoryRouter.get("/get/count", auth, getCategoriesCount)
categoryRouter.get("/get/count/subCat", auth, getSubCategoriesCount)
categoryRouter.get("/:id", auth, getCategory)
categoryRouter.delete("/deleteImage", auth, removeImageFromCloudinary)
categoryRouter.delete("/:id", auth, deleteCategory)
categoryRouter.put("/:id", auth, updatedCategory)



export default categoryRouter;