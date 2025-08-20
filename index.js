const express=require('express')
const app=express()
const dotenv=require('dotenv')
const connectDB=require('./config/db')
const cors=require('cors')
const colors=require('colors')
const authRoutes=require('./routes/authRoutes')
const categoryRoutes=require('./routes/categoryRoutes')
const productRoutes=require('./routes/productRoutes')

app.use(cors())
app.use(express.json())
app.use("/auth",authRoutes)
app.use("/category",categoryRoutes)
app.use("/product",productRoutes)

dotenv.config()
connectDB()

let PORT=process.env.PORT

app.listen(PORT,()=>{
    console.log(`Server successfully running on ${PORT}`.bgGreen.red)
})