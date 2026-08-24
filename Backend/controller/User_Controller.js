import UserModel from "../model/User_Model.js";

 export async function registration (request,response){
        const registerationData=request.body
    const{email,password,name,phone,city,address}=registerationData
    const pic=request.file.filename
    console.log(`picname is ${pic}`);
    try{
        const regDoc=new UserModel({email,password,name,phone,city,pic,address})
        await regDoc.save()
 response.json ({"message":"Registration Done"})
}
    catch(error){
        console.log(error);
        
        }

}
// --------------user profile------------
export async function profile(request,response)
{
    const email=request.query.email
    console.log(` Email of user is ${email}`);
    try{
        const UserDoc= await UserModel.findOne({email:email})
        response.json({"profileData":UserDoc})

    }
    catch(error){
        console.log(error);
        
    }
    

}


// --------------user registration-------------


export async function registeration(request,response)
{
    const registerationData=request.body
    const{email,password,name,phone,city,address}=registerationData
    const pic=request.file.filename
    console.log(`picname is ${pic}`);
    try{
        const regDoc=new UserModel({email,password,name,phone,city,pic,address})
        await regDoc.save()
  response.json({"Message": "Registration Done"})
    }
    catch(error){
        console.log(error);
        
        }
    }



    export async function UserLogin(request,response){
    const loginData=request.body;
    const {email,password}=loginData
    try{
        const userDoc=await UserModel.findOne({email:email,password:password})
        if(userDoc !== null){
            response.json({"Message":"Login Successful",token:email,"status":"success"})
        }
        else{
            response.json({"Message":"Invalid Credientials"})
        }
    }
    catch(error){
        console.log(error);
        // response.status(500).json({"Message":"Server Error"})
        
    }


}