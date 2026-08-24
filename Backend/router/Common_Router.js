import express from "express";
import { addAbout, addContact } from "../controller/Common_Controller.js";// js is important

const commonRouter=express.Router()



 commonRouter.post("/addContact",addContact)
 commonRouter.post("/addAbout",addAbout)
export default commonRouter 