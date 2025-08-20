const express=require('express')
const { createUserController, loginController, testController, forgotPasswordController, getAllUsersController } = require('../controllers/authControllers')
const { requireSignin, isAdmin } = require('../middlewares/authMiddleware')
const router=express.Router()

router.post("/create-user",createUserController)
router.post("/login-user",loginController)
router.get("/test",requireSignin,isAdmin,testController)
router.post("/forgotpass",forgotPasswordController)
router.get("/allusers",getAllUsersController)
router.get("/userauth",requireSignin,(req,res)=>{
    res.status(200).send({ok:true})
})
router.get("/adminauth",requireSignin,isAdmin,(req,res)=>{
    res.status(200).send({ok:true})
})

module.exports=router