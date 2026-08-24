import express from "express";
import commonRouter from "./router/Common_Router.js";
import adminRouter from "./router/Admin_Router.js";
import { dbConnect } from "./database/dbInfo.js"
import cors from 'cors'
import userRouter from "./router/User_Router.js"
//import { dbConnect } from


//import { registration } from "./controller/User_Controller.js";
// if we doesnt download the module then we write require instead of import


// creating server start 
const serverApp=express()
const PORTNUMBER=4000
dbConnect()
// configure Router in server using use()function(middleware)
 serverApp.use(cors()) // for communicating with front End(react)
serverApp.use(express.json()) 


serverApp.use(express.static("public")) //to tell the server 
serverApp.use("/",commonRouter)
serverApp.use("/user",userRouter)
 serverApp.use("/admin",adminRouter)
  // most important line
// creating URL for localhost
serverApp.listen(PORTNUMBER,()=>{

    console.log(`ye mera server bhai http://localhost:${PORTNUMBER}`);
    
})
