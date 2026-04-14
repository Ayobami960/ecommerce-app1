import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Provide name"]
    },
     email: {
        type: String,
        required: [true, "Provide email"],
        unique: true
    },
     password: {
        type: String,
        required: [true, "Provide password"]
    },
     avatar: {
        type: String,
        default: ""
    },
    mobile: {
        type: Number,
        default: null
    },
     access_token: {
        type: String,
        default: ""
    },
    refresh_token: {
        type: String,
        default: ""
    },
     verify_email: {
        type: String,
        default: false
    },
     last_login_date: {
        type: Date,
        default: ""
    },
     status: {
        type: String,
        emum: ["Active", "Inactive", "Suspended"],
        default: "Active"
    },
    address_details: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'address'
        }
    ],
    shopping_cart: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'cartProduct'
        }
    ],
    orderHistory: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'order'
        }
    ],
    otp: {
        type: String
    },
    otpExpires: {
        type: Date
    },
    role: {
        type: String,
        emum: ["ADMIN", "USER"],
        default: "Active"
    },

}, {timestamps: true})

const UserModel = mongoose.model("User", userSchema)
export default UserModel;