import { Router } from "express"

import auth from "../middlewares/auth.js";
import { addToMyListController, deleteToMyListController, getToMyListController } from "../controllers/mylist._controller.js";

const MyListRouter = Router()
MyListRouter.post("/add", auth,  addToMyListController)
MyListRouter.get("/", auth,  getToMyListController)
MyListRouter.delete("/:id", auth,  deleteToMyListController)

export default MyListRouter;

