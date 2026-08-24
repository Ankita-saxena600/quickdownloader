import mongoose from 'mongoose'

 const DBURL=`mongodb+srv://ankitamern:mernlearningankita@mycluster.xkuidle.mongodb.net/project_db`


export const dbConnect=async()=>{

try{
     const connection=await mongoose.connect(DBURL)
     console.log(`database connection  established sucessfully`);
     

}
catch(err)
{
    console.log(err);
    
}


}

