import UserModel from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import sendEmailFun from "../config/sendEmail.js";
import VerificationEmail from "../utils/verifyEmailTemplate.js";
import generatedRefreshToken from "../utils/generatedRefreshToken.js";
import generatedAccessToken from "../utils/generatedAccessToken.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";



export async function registerUserController(req, res) {
    try {
        let user;

        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill in all required fields.",
                error: true,
                success: false
            })
        }

        user = await UserModel.findOne({ email: email });

        if (user) {
            return res.json({
                message: "An account with this email already exists.",
                error: true,
                success: false
            })
        }


        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

        const salt = await bcryptjs.genSalt(10);
        const hashPassword = await bcryptjs.hash(password, salt);

        user = new UserModel({
            email,
            password, hashPassword,
            name,
            otp: verifyCode,
            otpExpires: Date.now() + 600000
        });

        await user.save();

        // send verification email
        await sendEmailFun({
            sendTo: email,
            subject: "Verify email from flash shopping App",
            text: "",
            html: VerificationEmail(name, verifyCode)
        })

        // create a JWT token fo verification purposes
        const token = jwt.sign(
            { email: user.email, id: user._id },
            peocess.env.JSON_WEB_TOKEN_SECRET_KEY
        )


        return res.status(200).json({
            success: true,
            error: false,
            message: "User registerd successfully!",
            token: token,
        })


    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}


export async function verifyEmailController(req, res) {
    try {
        const { email, otp } = req.body;

        const user = await UserModel.findOne({ email: email })
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }

        const isCodeValid = user.otp === otp;
        const isNotExpired = user.otpExpires > Date.now();

        if (isCodeValid && isNotExpired) {
            user.verify_email = true;
            user.otp = null;
            user.otpExpires = null;
            await user.save();
            return res.status(200).json({
                error: false,
                success: true,
                message: "Email verified successfully"
            })
        } else if (!isCodeValid) {
            return res.status(400).json({ error: true, success: false, message: "Invalid OTP" });
        } else {
            return res.status(400).json({ error: true, success: false, message: "OTP expired" })
        }

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function loginUserController(req, res) {
    try {

        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({
                message: "Please fill in all required fields.",
                error: true,
                success: false
            })
        }


        const user = await UserModel.findOne({ email: email })
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                error: true,
                success: false,
            })
        }

        if (user.verify_email !== true) {
            return res.status(404).json({
                message: "Your Email is not verify yet please verify your email!",
                error: true,
                success: false,
            })
        }


        const checkPassword = bcryptjs.compare(password, user.password);
        if (!checkPassword) {
            return res.status(404).json({
                message: "Check your password",
                error: true,
                success: false,
            })
        }


        const accesstoken = await generatedAccessToken(user._id);
        const refreshToken = await generatedRefreshToken(user._id);

        const updateUser = await UserModel.findByIdAndUpdate(user?._id, {
            last_login_date: new Date()
        })

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        }

        res.cookie("accesstoken", accesstoken, cookiesOption)
        res.cookie("refreshToken", refreshToken, cookiesOption)

        return res.json({
            message: "Login successfully",
            error: false,
            success: true,
            data: {
                accesstoken,
                refreshToken
            }
        })


    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function logoutController(req, res) {
    try {
        const userid = req.userId
        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        }

        res.clearCookie("accessToken", cookiesOption)
        res.clearCookie("refreshToken", cookiesOption)

        const removeRefreshToken = await UserModel.findByIdAndUpdate(userid, {
            refresh_token: ""
        })

        return res.json({
            message: "Logout successfully",
            error: false,
            success: true,
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// image upload
var imagesArr = [];
export async function userAvatarController(req, res) {
    try {
        imagesArr = [];

        const userId = req.userId
        const image = req.files;

        const user = await UserModel.findOne({ _id: userId });
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                error: true,
                success: false,
            })
        }

        // remove image from cloudinary
        const imgUrl = user.avatar;

        const urlArr = imgUrl.split("/");
        const avatar_image = urlArr[urlArr.length - 1];

        const imageName = avatar_image.split(".")[0];

        if (imageName) {
            const res = await cloudinary.uploader.destroy(
                imageName,
                (error, result) => {

                }
            );
        }

        console.log(image)

        const options = {
            use_filename: true,
            unique_filename: false,
            overwrite: false
        };

        for (let i = 0; i < image?.length; i++) {

            const img = await cloudinary.uploader.upload(
                image[i].path,
                options,
                function (error, result) {
                    console.log(result)
                    imagesArr.push(result.secure_url);
                    fs.unlinkSync(`uploads/${req.files[i].filename}`);
                    console.log(req.files[i].filename)
                }
            );
        }

        user.avatar = imagesArr[0];
        await user.save();

        return res.status(200).json({
            _id: userId,
            avatar: imagesArr[0]
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}



export async function removeImageFromCloudinary(req, res) {
    const imgUrl = req.query.img;

    const urlArr = imgUrl.split("/");
    const image = urlArr[urlArr.length - 1];

    const imageName = image.split(".")[0];

    if (imageName) {
        const check = await cloudinary.uploader.destroy(
            imageName,
            (error, result) => {

            }
        );

        if (check) {
            res.status(200).send(check)
        }
    }
}


export async function updateUserDetails(req, res) {
    try {
        const userId = req.userId;
        const { name, email, moblie, password } = req.body;

        const userExist = await UserModel.findById(userId);

        if (!userExist) {
            return res.status(400).send({ message: "The user cannt be updated!", error: true, success: false })
        }

        let verifyCode = "";

        if (email !== userExist.email) {
            verifyCode = Math.floor(100000 + Math.random() * 900000).toString();
        }

        let hashPassword = "";

        if (password) {
            const salt = await bcryptjs.genSalt(10)
            hashPassword = await bcryptjs.hash(password, salt)
        } else {
            hashPassword = userExist.password;
        }

        const updateUser = await UserModel.findByIdAndUpdate(
            userId,
            {
                name: name,
                mobile: moblie,
                email: email,
                verify_email: email !== userExist.email ? false : true,
                password: hashPassword,
                otp: verifyCode !== "" ? verifyCode : null,
                otpExpires: verifyCode !== "" ? Date.now() + 600000 : ''
            },
            { new: true }
        )

        if (email !== userExist.email) {
            await sendEmailFun({
                sendTo: email,
                subject: "Verify email from flash shopping App ",
                text: "",
                html: VerificationEmail(name, verifyCode)
            });
        }

        return res.status(200).json({
            success: true,
            error: false,
            message: "User Updated successfully!",
            user: updateUser,
        })



    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}




export async function forgetPasswordController(req, res) {
    try {
        const { email } = req.body;
        
        

        const user = await UserModel.findOne({ email });

        // console.log(user)

        if (!user) {
            return res.status(400).json({
                message: "Email not available",
                error: true,
                success: false
            })
        }
        else {
            let verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

            user.otp = verifyCode
            user.otpExpires = Date.now() + 600000;

            await user.save();

              await sendEmailFun({
                sendTo: email,
                subject: "Verify email from flash shopping App ",
                text: "",
                html: VerificationEmail(user.name, verifyCode)
            });

            const updateUser = await UserModel.findByIdAndUpdate(
                user?._id,
                {

                    otp: verifyCode,
                    otpExpires: Date.now() + 600000
                }
            )

            return res.josn({
                message: "oto has been sent, Please check your email",
                error: false,
                success: true
            });

        }



    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }


}



export async function verifyPasswordPasswordOtp(req, res) {
    try {
        const {email, otp} = req.body;

        const user = await UserModel.findOne({email: email})

        console.log(user)

        if(!user){
            return res.status(400).json({
                message: "Email not available",
                error: true,
                success: false
            })
        }

        if(!email || !otp){
            return res.status(400).json({
                message: "Provide required field email, otp.",
                error: true,
                success: false
            })
        }

        if (otp !== user.otp){
             return res.status(400).json({
                message: "Invailid OTP",
                error: true,
                success: false
            })
        }

        const currentTime = new Date().toISOString()

        if(user.otpExpires < currentTime) {
            return res.status(400).json({
                message: "OTP is expired",
                error: true,
                success: false
            })
        }

        user.otp = "";
        user.otpExpires = "";

        await user.save();

        return res.status(200).json({
            message: "Verify OTP successfully",
            error: true,
            success: false
        })



    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }


}



// reset the password
export async function resetpassword(req, res) {
    try {
        const {email, newPassword, confirmPassword} = req.body;
        if(!email || !newPassword || !confirmPassword){
            return res.status(400).json({
                message: "Provide required fields email, newPassword, confirmPassword"
            })
        }

        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(400).json({
                message: "Email is not available",
                error: true,
                success: false
            })
        }

         if(!newPassword !== confirmPassword){
            return res.status(400).json({
                message: "newPassord and confirmPassword must be same.",
                error: true,
                success: false
            })
        }
        const salt = await bcryptjs.genSalt(10);
        const hashPassword = await bcryptjs.hash(password, salt);

        user.password = hashPassword;
        await user.save();


        return res.json({
            message: "Password updated successfully",
            error: false,
            success: true
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }


}


// refresh token controller
export async function refreshToken(req, res) {
    try {
        const refreshToken = req.cookies.refreshToken || req?.headers?.authorization?.split("")[1]

        if(!refreshToken){
            return res.status(401).json({
                message: "Invalid token",
                error: true,
                success: false
            })
        }

        const userId = verifyToken?._id;
        const newAccessToken = await generatedAccessToken(userId);

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        }

        res.cookie('accessToken', newAccessToken, cookiesOption)

        return res.json({
            message: "New Access token generated",
            error: false,
            success: true,
            data: {
                accessToken : newAccessToken
            }
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }


}


// get login user details
export async function userDetails(req, res) {
    try {
       const userId = req.userId

    //    console.log(userId)

       const user = await UserModel.findById(userId).select('-password -refresh_token')

       return res.json({
        message: "user details",
        data: user,
        error: false,
        success: true
       })
    } catch (error) {
        return res.status(500).json({
            message: "Something is wrong",
            error: true,
            success: false
        })
    }


}