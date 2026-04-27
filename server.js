import express from 'express';
import {connectDB} from "./config/db.js";
import userRouter from "./routes/user.route.js";
import otpRouter from "./routes/otp.route.js";
import categoryRouter from "./routes/categoryRoute.js";
import productRouter from "./routes/productRoute.js";
import cors from 'cors'
const app=express();
connectDB();

  app.use(express.json())  

  app.use(cors())
                     
app.get("/",(req,res)=>{
    try{
        return res.json({
        message:"server is running successfully",
        success: true
    })
    }
    catch(error){
       return res.json({
         message:"server error",
        success: false
       })
    }
})
app.use("/api/v1/user",userRouter);
app.use("/api/v1/otp", otpRouter);
app.use("/api/v1/category", categoryRouter);
app.use("/api/v1/product", productRouter);
app.listen(3000,function(){
    console.log("server is running")
})
