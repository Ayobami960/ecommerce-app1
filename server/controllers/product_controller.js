import { request } from "express";
import ProductModel from "../models/product.model.js";
import cloudinary from "../config/cloudinary.js";


// image upload
var imagesArr = [];
export async function uploadImages(req, res) {
    try {
        imagesArr = [];


        const image = req.files;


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
                    // console.log(req.files[i].filename)
                }
            );
        }

        return res.status(200).json({
            images: imagesArr
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}


// create category
export async function createProduct(req, res) {
    try {
        let product = new ProductModel({
            name: req.body.name,
            description: req.body.description,
            images: imagesArr,
            brand: req.body.brand,
            price: req.body.price,
            oldPrice: req.body.oldPrice,
            catName: req.body.catName,
            catId: req.body.catId,
            subCatId: req.body.subCatId,
            subCat: req.body.subCat,
            subCatName: req.body.subCatName,
            thirdsubCat: req.body.thirdsubCat,
            thirdsubCatName: req.body.thirdsubCatName,
            thirdsubCatId: req.body.thirdsubCatId,
            category: req.body.category,
            countInStock: req.body.countInStock,
            rating: req.body.rating,
            isFeatured: req.body.isFeatured,
            discount: req.body.discount,
            productRam: req.body.productRam,
            size: req.body.size,
            productWeight: req.body.productWeight,
            location: req.body.location,
            dateCreated: req.body.dateCreated
        })

        product = await product.save();

        if (!product) {
            res.status(401).json({
                error: true,
                success: false,
                message: "Product Not created"
            });
        }

        imagesArr = [];

        return res.status(200).json({
            message: "Product Created successfully",
            error: false,
            success: true,
            product: product
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}


// get all products
export async function getAllProducts(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage);

        const totalPosts = await ProductModel.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({
                message: "Page not found",
                success: false,
                error: true
            })
        }

        const products = await ProductModel.find().populate('category')
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();

        if (!products) {
            res.status(401).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
            totalPages: totalPages,
            page: page,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}


// get all products by category id
export async function getAllProductsByCatId(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10000;

        const totalPosts = await ProductModel.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({
                message: "Page not found",
                success: false,
                error: true
            })
        }

        const products = await ProductModel.find({
            catId: req.params.id
        }).populate('category')
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();

        if (!products) {
            res.status(401).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
            totalPages: totalPages,
            page: page,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}


export async function getAllProductsByCatName(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10000;

        const totalPosts = await ProductModel.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({
                message: "Page not found",
                success: false,
                error: true
            })
        }

        const products = await ProductModel.find({
            catName: req.query.catName
        }).populate('category')
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();

        if (!products) {
            res.status(401).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
            totalPages: totalPages,
            page: page,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function getAllProductsBySubCatId(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10000;

        const totalPosts = await ProductModel.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({
                message: "Page not found",
                success: false,
                error: true
            })
        }

        const products = await ProductModel.find({
            subCat: req.params.id
        }).populate('category')
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();

        if (!products) {
            res.status(401).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
            totalPages: totalPages,
            page: page,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}



export async function getAllProductsBySubCatName(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10000;

        const totalPosts = await ProductModel.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({
                message: "Page not found",
                success: false,
                error: true
            })
        }

        const products = await ProductModel.find({
            subCatName: req.query.subCatName
        }).populate('category')
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();

        if (!products) {
            res.status(401).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
            totalPages: totalPages,
            page: page,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}



export async function getAllProductsByThirdSubCatId(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10000;

        const totalPosts = await ProductModel.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({
                message: "Page not found",
                success: false,
                error: true
            })
        }

        const products = await ProductModel.find({
            thirdsubCatId: req.params.id
        }).populate('category')
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();

        if (!products) {
            res.status(401).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
            totalPages: totalPages,
            page: page,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function getAllProductsByThirdSubCatName(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10000;

        const totalPosts = await ProductModel.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({
                message: "Page not found",
                success: false,
                error: true
            })
        }

        const products = await ProductModel.find({
            thirdsubCat: req.query.thirdsubCat
        }).populate('category')
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();

        if (!products) {
            res.status(401).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
            totalPages: totalPages,
            page: page,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function getAllProductsByPrice(req, res) {
    try {
        let productList = [];

        if (request.query.catId !== "" && req.query.catId !== undefined) {
            const productListArr = await ProductModel.find({
                catId: req.query.catId,
            }).populate("category")

            productList = productListArr;
        }

        if (request.query.subCatId !== "" && req.query.subCatId !== undefined) {
            const productListArr = await ProductModel.find({
                subCatId: req.query.subCatId,
            }).populate("category")

            productList = productListArr;
        }

        if (request.query.thirdsubCatId !== "" && req.query.thirdsubCatId !== undefined) {
            const productListArr = await ProductModel.find({
                thirdsubCatId: req.query.thirdsubCatId,
            }).populate("category")

            productList = productListArr;
        }

        const filteredProducts = productList.filter((product) => {
            if (req.query.minPrice && product.price < parseInt(+req.query.minPrice)) {
                return false;
            }
            if (req.query.maxPrice && product.price < parseInt(+req.query.maxPrice)) {
                return false;
            }
            return true;
        })

        return res.status(200).json({
            error: false,
            success: true,
            products: filteredProducts,
            totalPages: 0,
            page: 0,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function getAllProductsByRating(req, res) {
    try {

        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10000;

        const totalPosts = await ProductModel.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({
                message: "Page not found",
                success: false,
                error: true
            })
        }

        let products = [];

        if (req.query.catId !== undefined) {
            products = await ProductModel.find({
                rating: req.query.rating,
                catId: req.query.catId,
            }).populate('category')
                .skip((page - 1) * perPage)
                .limit(perPage)
                .exec();
        }

        if (req.query.subCatId !== undefined) {
            products = await ProductModel.find({
                rating: req.query.rating,
                subCatId: req.query.subCatId,
            }).populate('category')
                .skip((page - 1) * perPage)
                .limit(perPage)
                .exec();
        }


        if (req.query.thirdsubCatId !== undefined) {
            products = await ProductModel.find({
                rating: req.query.rating,
                thirdsubCatId: req.query.thirdsubCatId,
            }).populate('category')
                .skip((page - 1) * perPage)
                .limit(perPage)
                .exec();
        }




        if (!products) {
            res.status(401).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
            totalPages: totalPages,
            page: page,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}


export async function getProductsCount(req, res) {
    try {
        const productsCount = await ProductModel.countDocuments();

        if (!productsCount) {
            res.status(404).json({
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            error: false,
            success: true,
            productsCount: productsCount
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function getAllFeaturedProducts(req, res) {
    try {

        const products = await ProductModel.find({
            isFeatured: true
        }).populate('category')

        if (!products) {
            res.status(404).json({
                error: true,
                success: false
            })
        }

        return response.status(200).json({
            error: false,
            success: true,
            data: products,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function deleteProducts(req, res) {
    try {
        const product = await ProductModel.findById(req.params.id).populate("category");

        if (!product) {
            return res.status(404).json({
                message: "Product Not found",
                error: true,
                success: false
            })
        }

        const images = product.images;
        let img = "";
        for (img of images) {
            const imgUrl = img;
            const urlArr = imgUrl.split("/");
            const image = urlArr[urlArr.lenght - 1];

            const imageName = image.split(".")[0];

            if (imageName) {
                cloudinary.uploader.destroy(imageName, (error, result) => {
                    // console.log(error, result)
                })
            }
        }

        const deletedProduct = await ProductModel.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            res.status(404).json({
                message: "Product not deleted!",
                success: false,
                error: true
            })
        }

        return res.status(200).json({
            message: "Product deleted!",
            success: true,
            error: false
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function getProduct(req, res) {
    try {
        const product = await ProductModel.findById(req.params.id).populate("category");

        if(!product){
             return res.status(404).json({
                message: "Product Not found",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            success: true,
            error: false,
            product: product
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}



export async function removeImageFromCloudinary(req, res) {
    try {
        const imgUrl = req.query.img;

        const urlArr = imgUrl.split("/");
        const image = urlArr[urlArr.length - 1];

        const imageName = image.split(".")[0];

        if (imageName) {
            const res = await cloudinary.uploader.destroy(
                imageName,
                (error, result) => {
                    console.log(error.res)
                }
            );
            if (res) {
                res.status(200).send(res);
            }
        }

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function updateProduct(req, res) {
    try {
        const  product = await ProductModel.findByIdAndUpdate(
            req.params.id,
            {
            name: req.body.name,
            description: req.body.description,
            images: imagesArr,
            brand: req.body.brand,
            price: req.body.price,
            oldPrice: req.body.oldPrice,
            catName: req.body.catName,
            catId: req.body.catId,
            subCatId: req.body.subCatId,
            subCat: req.body.subCat,
            thirdsubCat: req.body.thirdsubCat,
            thirdsubCatName: req.body.thirdsubCatName,
            thirdsubCatId: req.body.thirdsubCatId,
            category: req.body.category,
            countInStock: req.body.countInStock,
            rating: req.body.rating,
            isFeatured: req.body.isFeatured,
            discount: req.body.discount,
            productRam: req.body.productRam,
            size: req.body.size,
            productWeight: req.body.productWeight,
        })


         if (!product) {
            res.status(404).json({
                error: true,
                success: false,
                message: "Product not found"
            });
        }
       
        imagesArr = [];

        return res.status(200).json({
            message: "Product updated successfully",
            error: false,
            success: true,
            product: product
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}
