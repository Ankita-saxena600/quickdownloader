import express from "express"
import { imageUpload } from "../middleware/ImageUpload_Middleware.js"
import { registration ,UserLogin,profile} from "../controller/User_Controller.js"
 const userRouter=express.Router()

 userRouter.post("/register",imageUpload,registration)
 userRouter.post("/userLogin",UserLogin)
 userRouter.get("/userProfile",profile)
 //userRouter.post("/register",imageUpload,registration)
 export default userRouter  