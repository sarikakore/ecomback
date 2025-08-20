const authModel=require('../models/authModel')
const jwt=require('jsonwebtoken')
const {hashPassword,comparePassword}=require('../helper/authHelper')
const createUserController=async (req,res)=>{
    try{
        const {name,email,password,address,phone,answer}=req.body
        if(!name)
        {
            res.status(404).send({Error:"Name is required"})
        }
        if(!email)
        {
            res.status(404).send({Error:"Email is required"})
        }
        if(!password)
        {
            res.status(404).send({Error:"Password is required"})
        }
        if(!address)
        {
            res.status(404).send({Error:"Address is required"})
        }
        if(!phone)
        {
            res.status(404).send({Error:"Phone is required"})
        }
        if(!answer)
        {
            res.status(404).send({Error:"Answer is required"})
        }
        const existingUser=await authModel.findOne({email})
        if(existingUser)
        {
            res.status(200).send({
                success:true,
                message:"Already registerd user, please login"
            })
        }
        const hashedPassword=await hashPassword(password)
        const user=await new authModel({name,email,password:hashedPassword,address,phone,answer}).save()
        res.status(201).send({
            success:true,
            message:"New user created successfully",
            user
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in creating new user"
        })
    }
}

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(404).send({
        success: false,
        message: "Invalid email or password",
      });
    }
    let user = await authModel.findOne({ email });
    if (!user) {
      res.status(400).send({
        success: false,
        message: "Email is not registered",
      });
    }
    let match = await comparePassword(password, user.password);
    if (!match) {
      res.status(400).send({
        success: false,
        message: "Invalid Password",
      });
    }
    let token = jwt.sign({_id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(200).send({
      success: true,
      message: "Successfully logged in",
      user: {
        name: user.name,
        email: user.email,
        password: user.password,
        phone: user.phone,
        address: user.address,
        answer: user.answer,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in login user",
    });
  }
};

const forgotPasswordController=async (req,res)=>{
  try
  {
    const {email,answer,newPassword}=req.body
    if(!email)
    {
      res.status(400).send({
        Message:"Email is required"
      })
    }
    if(!newPassword)
    {
      res.status(400).send({
        Message:"Password is required"
      })
    }
    if(!answer)
    {
      res.status(400).send({
        Message:"Answer is required"
      })
    }
    const user=await authModel.findOne({email,answer})
    if(!user)
    {
      return res.status(404).send({
        success:false,
        message:"Incorrect email or answer"
      })
    }
    const hashed=await hashPassword(newPassword)
    await authModel.findByIdAndUpdate(user._id,{password:hashed})
    res.status(200).send({
      success:true,
      message:"Password reset successfully"
    })
  }catch (error) {
    res.status(500).send({
      success: false,
      message: "Something Went Wrong!!",
    });
  }
}

const getAllUsersController=async (req,res)=>{
  try
  {
    let users=await authModel.find({})
    res.status(200).send({
      success:true,
      message:"Got all the users",
      users
    })
  }catch (error) {
    res.status(500).send({
      success: false,
      message: "Can not get all users",
    });
  }
}

const testController=(req,res)=>{
  res.send("test controller")
}

module.exports={createUserController,loginController,testController,forgotPasswordController,getAllUsersController}