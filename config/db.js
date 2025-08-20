const mongoose=require('mongoose')
const colors=require('colors')
let connectDB=async ()=>{
    try{
        let conn=await mongoose.connect(process.env.MONGO_URL)
        console.log(`Successfully connected to mongodb server ${conn.connection.host}`.bgMagenta.green)
    }catch(error)
    {
        console.log("Error in connecting to the Database".red)
    }
}
module.exports=connectDB