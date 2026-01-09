const mongoose=require("mongoose")
const connectionString=process.env.connectionString
const connectDb=async()=>{
    try {
        await mongoose.connect(connectionString)
        console.log("Conknection with databse is successfull")
    } catch (error) {
        console.log("Connection with databse is failed")
        process.exit(1)
    }
}
module.exports=connectDb