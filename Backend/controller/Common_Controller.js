export async function addContact(request,response){
// code for contact insertion 


 const contactObject=request.body
 const{name,email,phone,question}=contactObject // object destructing
 console.log(`name is ${name}`);
 console.log(`email is ${email}`);
 console.log(`phone is ${phone}`);
 console.log(`question is ${question}`);
 
 
 // console.log("name is"+contactObject.name,"email is"+contactObject.email,"phone number is"+contactObject.phone);
 response.json({"message":"contact added succesfully"})

//response.send("<h1> contact add succesfull</h1>")

}
export async function addAbout(request,response){
    
    const aboutObject=request.body
    const{name,email,phone,question}=aboutObject
    console.log(`name is ${name}`);
    console.log(`email is ${email}`);
    console.log(`phone is ${phone}`);
    console.log(`question is ${question}`);
    
    response.json({"message":"about added successfully"})
}