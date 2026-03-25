import mongoose from "mongoose";

const dbConnect = async() =>{
    try{
        await mongoose.connect("mongodb://localhost:27017/Backend");
        console.log("Mongodb connected");
    }
    catch(err){
        console.log("Mongo db not connected");
    }
}

export default dbConnect;








