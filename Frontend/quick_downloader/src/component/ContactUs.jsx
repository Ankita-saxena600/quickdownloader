import Swal from 'sweetalert2'
import '../css/contactus.css'
import { useState } from 'react'
import axios from "axios"

function ContactUs(){ const [contact, setContact] = useState({ name: "", email: "", phone: "", question: "" })
        
    const URL="http://localhost:4000/addContact"
        function fetchData(e)  // e is event object passed by react
                {

            //console.log(e);
            //console.log(e.target.name);
            //console.log(e.target.value);
            setContact({...contact,[e.target.name]:e.target.value})
            console.log(contact);
          }
   async function submitData(e){

e.preventDefault()
// it will prevent a default behavior of submit button
  try {
             const serverResponse= await axios.post(URL,contact) //axios.post(URL,contact)
        console.log(serverResponse);
        //alert(serverResponse.data.message)


        Swal.fire({
  title: "😊Contact detailed",  //
  text: serverResponse.data.message,
  icon: "success"
});

setContact({name: "", email: "", phone: "", question: ""  }) // it empty all fields
  }
  catch(error){
    console.log(error);
    
  }

   }
 return(
    <>
    <div className="contact-container">
       <h2 style={{textAlign:"center"}}> Contact Us</h2>
        
        
            <form onSubmit={submitData}className="contact-form">

               <label>Name:</label>
                <input type="text" name="name" onChange={fetchData}value={contact.name} />
                
               <label>Email:</label>
                <input type="text" name="email" onChange={fetchData}value={contact.email} />
                
               <label>Phone:</label>
                <input type="text" name="phone" onChange={fetchData}value={contact.phone} />
                
              <label>Question</label>
                <textarea name="question"rows="4" onChange={fetchData}value={contact.question}></textarea>
                <button type="submit">Submit</button>

            </form>
   
    </div>
    

    
    </>
 )


}

export default ContactUs