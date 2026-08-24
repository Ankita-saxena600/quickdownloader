import mongoose from "mongoose";
import ContactModel from "../model/Contact_Model.js";

export async function allContacts(request,response)
{

    try{
      const contactDocs= await ContactModel.find()//SElevt * from contact
      console.log(`all contacts ${contactDocs}`)
      response.json({"contactDetails":contactDocs})
      
    }

    catch(err)
    {

        console.log(err);
        
    }


}