import express from 'express'
import {allContacts} from '../controller/Admin_Controller.js'
const adminRouter=express.Router()

adminRouter.get("/allContacts",allContacts)


export default adminRouter