import UserModel from "../models/user.model.js";
import CartProductModel from "../models/cartproduct.model.js";


export const addToCartItemController = async(req, res) => {
    try {
        const userId = req.userId
        const {productId} = req.body

        if(productId) {
            return res.status(402).json({
                message: "Provide productId",
                error: true,
                success: false
            })
        }

        const checkItemCart = await CartProductModel.findOne({
            userId: userId,
            productId: productId
        })

        if(checkItemCart) {
            return res.status(400).json({
                message: "Item alreadly in cart, go to the cart to increase number of items",
                error: true,
                success: false
            })
        }

        const cartItem = new CartProductModel({
            quantity: 1,
            userId: userId,
            productId, productId
        })

        const save = await cartItem.save();

        const updateCartUser = await UserModel.updateOne({_id: userId}, {
            $push: {
                shopping_cart:productId
            }
        })

        return res.status(200).json({
            message: "Item add successfully",
            error: false,
            success: true,
            data: save
        })

    } catch (error) {
         return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export const getCartItemController = async(req, res) => {
    try {
        const userId = req.userId;
        
        const cartItem = await CartProductModel.find({
            userId: userId
        }).populate('productId')

        return res.status(200).json({
            error: false,
            success: true,
            data: cartItem
        })
    } catch (error) {
         return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}



export const updateCartItemController = async(req, res) => {
    try {
        const userId = req.userId
        const {_id, qty} = req.body;

        if(!_id || !qty){
            return res.status(400).json({
                message: "select item  before you update",
                error: true,
                success: false
            })
        }

        const updateCartitem = await CartProductModel.updateOne({
            _id: _id,
            userId: userId
        }, {
            quantity: qty
        })

        return res.status(200).json({
            message: "Update cart",
            error: false,
            success: true,
            data: updateCartitem
        })
        
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function deleteCartItemController(req, res) {
    try {
        const userId = req.userId;
        const {_id, productId} = req.body

        if(!_id){
            return res.status(400).json({
            message: "provide a product by selection",
            success: true,
            error: false
        })
        }
        
        const deletedProduct = await CartProductModel.findByIdAndDelete({_id: _id, userId : userId});

        if (!deletedProduct) {
            res.status(404).json({
                message: "The product in the cart is not found",
                success: false,
                error: true
            })
        }

        const user = await UserModel.findOne({
            _id: userId
        })

        const cartItems = user?.shopping_cart;

        const updatedUserCart = [...cartItems.slice(0, cartItems.indexOf(productId)), ...
            cartItems.slice(cartItems.indexOf(productId) + 1)];

        user.shopping_cart = updatedUserCart;
        await user.save()


        return res.status(200).json({
            message: "Item remove",
            success: true,
            error: false,
            data: deletedProduct
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}