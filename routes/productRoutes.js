const express=require('express')
const { requireSignin, isAdmin } = require('../middlewares/authMiddleware')
const formidable=require('express-formidable')
const { createProductController, getAllProductsController, getSingleProductController, getProductPhotoController, deleteProductController, updateProductController, filterProductController, searchProductController } = require('../controllers/productControllers')
const router=express.Router()

router.post("/create-product",requireSignin,isAdmin,formidable(),createProductController)
router.get("/all-products",getAllProductsController)
router.get("/single-product/:slug",getSingleProductController)
router.get("/product-photo/:pid",getProductPhotoController)
router.delete("/delete-product/:pid",requireSignin,isAdmin,deleteProductController)
router.put("/update-product/:pid",requireSignin,isAdmin,formidable(),updateProductController)
router.post("/filter-product",filterProductController)
router.get("/search-product/:key",searchProductController)


module.exports=router