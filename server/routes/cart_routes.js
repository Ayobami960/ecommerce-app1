import { Router } from "express"

import auth from "../middlewares/auth.js";
import { addToCartItemController, deleteCartItemController, getCartItemController, updateCartItemController } from "../controllers/cart_controller.js";

const cartRouter = Router()
cartRouter.post("/add", auth,  addToCartItemController)
cartRouter.put("/get", auth,  getCartItemController)
cartRouter.get("/update-qty", auth,  updateCartItemController)
cartRouter.get("/delete-cart-item", auth,  deleteCartItemController)



export default cartRouter;