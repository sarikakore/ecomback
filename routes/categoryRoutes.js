const express=require('express')
const { createCategoryController, getAllCategoriesController, getSingleCategoryController, updateCategoryController, deleteCategoryController } = require('../controllers/categoryControllers')
const { requireSignin, isAdmin } = require('../middlewares/authMiddleware')
const router=express.Router()

router.post("/create-category",requireSignin,isAdmin,createCategoryController)
router.get("/all-categories",getAllCategoriesController)
router.get("/single-category/:slug",getSingleCategoryController)
router.put("/update-category/:id",requireSignin,isAdmin,updateCategoryController)
router.delete("/delete-category/:id",requireSignin,isAdmin,deleteCategoryController)

module.exports=router