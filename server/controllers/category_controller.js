import { response } from "express";
import cloudinary from "../config/cloudinary.js";
import CategoryModel from "../models/category.model.js";
import fs from "fs";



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
export async function createCategory(req, res) {
    try {

        let category = new CategoryModel({
            name: req.body.name,
            images: imagesArr,
            color: req.body.color,
            parentId: req.body.parentId,
            parentCatName: req.body.parentCatName
        })

        if (!category) {
            res.status(401).json({
                message: "Categort not created",
                error: true,
                success: false
            })
        }

        category = await category.save();
        imagesArr = []

        res.status(201).json(category);

        return res.status(200).json({
            message: "Category created",
            error: false,
            success: true,
            category: category
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// get all category
export async function getCategories(req, res) {
    try {
        const categories = await CategoryModel.find();
        const categoryMap = {};

        categories.forEach(cat => {
            categoryMap[cat._id] = { ...cat._doc, children: [] };
        })
        const rootCategories = [];

        categories.forEach(cat => {
            if (cat.parentId) {
                categoryMap[cat.parentId].children.push(categoryMap[cat._id]);
            } else {
                rootCategories.push(categoryMap[cat._id]);
            }
        });

        return response.status(200).json({
            error: false,
            success: true,
            data: rootCategories
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// get category count
export async function getCategoriesCount(req, res) {
    try {
        const categoryCount = await CategoryModel.countDocuments({ parentId: undefined });
        if (!categoryCount) {
            res.status(401).json({ success: false, error: true })
        } else {
            res.send({
                categoryCount: categoryCount,
            })
        }
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}


export async function getSubCategoriesCount(req, res) {
    try {
        const categories = await CategoryModel.find();
        if (!categories) {
            res.status(401).json({ success: false, error: true })
        } else {
            const subCatList = [];
            for (let cat of categories) {
                if (cat.parentId !== undefined) {
                    subCatList.push(cat);
                }
            }

            res.send({
                SubCategoryCount: subCatList.length,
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


export async function getCategory(req, res) {
    try {
        const category = await CategoryModel.findById(req.params.id);

        if (!category) {
            res.status(401).json({
                message: "The category with the given ID was not found.",
                error: true,
                success: false
            });
        }


        return res.status(200).json({
            error: false,
            success: true,
            category: category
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



export async function deleteCategory(req, res) {
    try {
        const category = await CategoryModel.findById(req.params.id);
        const images = category.images;
        let img = "";

        for (img of images) {
            const imgUrl = img;
            const urlArr = imgUrl.split("/");
            const image = urlArr[urlArr.length - 1];

            const imageName = image.split(".")[0];

            if (imageName) {
                cloudinary.uploader.destroy(imageName, (error, result) => {
                    // console.log(error.res)
                })
            }
        }

        const subCategory = await CategoryModel.find({
            parentId: req.params.id
        });

        for (let i = 0; i < subCategory.length; i++) {
            const thirdsubCategory = await CategoryModel.find({
                parentId: subCategory[i]._id
            })

            for (let i = 0; i < thirdsubCategory.length; i++) {
                const deletedThirdSubCat = await CategoryModel.findByIdAndDelete(thirdsubCategory[i]._id);
            }
            const deletedThirdSubCat = await CategoryModel.findByIdAndDelete(subCategory[i]._id);
        }

        const deletedCat = await CategoryModel.findByIdAndDelete(req.params.id);

        if (!deletedCat) {
            res.status(404).json({
                message: "Category not found!",
                error: true,
                success: false,
            })
        }

        res.status(200).json({
            message: "Category Deleted!",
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


export async function updatedCategory(req, res) {
    try {
      
        const category = await CategoryModel.findByIdAndUpdate(req.params.id,
            {
                name: req.body.name,
                images: imagesArr.length > 0 ? imagesArr[0] : req.body.images,
                color: req.body.color,
                parentId: req.body.parentId,
                parentCatName: req.body.parentCatName
            },
            { new: true }
        );

        if (!category) {
            return res.status(404).json({
                message: "Category cannot be updated!",
                success: false,
                error: true
            });
        }

        imagesArr = [];

        res.status(200).json({
            message: "Category updated!",
            success: true,
            error: false,
            category: category
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}