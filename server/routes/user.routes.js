import {Router} from "express"
import { forgetPasswordController, loginUserController, logoutController, refreshToken, registerUserController, removeImageFromCloudinary, resetpassword, updateUserDetails, userAvatarController, userDetails, verifyEmailController, verifyPasswordPasswordOtp } from "../controllers/user_controller.js"
import auth from "../middlewares/auth.js"
import upload from "../middlewares/multer.js"

const userRouter = Router()
userRouter.post("/register", registerUserController)
userRouter.post("/verify-email", verifyEmailController)
userRouter.post("/login", loginUserController)
userRouter.get("/logout", auth, logoutController)
userRouter.put("/user-avatar", auth, upload.array('avatar'), userAvatarController)
userRouter.delete("/deleleImage", auth, removeImageFromCloudinary)
userRouter.put("/:id", auth, updateUserDetails)
userRouter.post("/forgot-password", forgetPasswordController)
userRouter.post("/verifyEmail", verifyPasswordPasswordOtp)
userRouter.post("/reset-password", resetpassword)
userRouter.post("/refresh-token", refreshToken)
userRouter.get("/user-details", auth, userDetails)





export default userRouter;