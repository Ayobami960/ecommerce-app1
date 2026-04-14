import CartProductModel from "../models/cartproduct.model.js";
import MyListModel from "../models/myList.model.js"


export const addToMyListController = async (req, res) => {
    try {
        const userId = req.userId;
        const {
            productId,
            productTitle,
            image,
            rating,
            price,
            oldPrice,
            brand,
            discount
        } = req.body;

        const item = await CartProductModel.findOne({
            userId: userId,
            productId: productId
        })

        if (item) {
            return res.status(400).json({
                message: "Item already in cart"
            })
        }


        const MyList = new MyListModel({
            productId,
            productTitle,
            image,
            rating,
            price,
            oldPrice,
            brand,
            discount,
            userId
        })



        const save = await MyList.save();

        return res.status(200).json({
            message: "The product saved in the my list",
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

export const deleteToMyListController = async (req, res) => {
    try {
        const myListItem = await MyListModel.findById(req.params.id);

        if(!myListItem){
            return res.status(404).json({
                error: true,
                success: false,
                message: "The item with this given id selection was not found"
            })
        }

        const deletedItem = await MyListModel.findByIdAndDelete(req.params.id);

        if(!deletedItem){
            return res.status(404).json({
                error: true,
                success: false,
                message: "The item is not deleted"
            })
        }

        return res.status(200).json({
            error: false,
            success: true,
            message: "The item removed from My List"
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export const getToMyListController = async (req, res) => {
    try {
        const userId = req.userId;

        const myListItem = await MyListModel.find({
            userId: userId
        })

         return res.status(200).json({
            error: false,
            success: true,
            data: myListItem
        })

    } catch (error) {
         return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}