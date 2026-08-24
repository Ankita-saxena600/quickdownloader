import '../css/aboutus.css'
import { useState } from 'react'
import Swal from 'sweetalert2'
import axios from 'axios'
function Aboutus(){ const [about,setAbout]=useState({ name:"",email:"",phone:"",question:""})
  
 const URL="http://localhost:4000/addAbout"
 function fetchData(e)
 {
     setAbout({...about,[e.target.name]:e.target.value})
     console.log(about);
    }

    async function submitData(e){
      e.preventDefault()
      try{
        const serverResponse= await axios.post(URL,about)  
      console.log(serverResponse);

      Swal.fire({
        title:"📨About detailed",
        text:serverResponse.data.message,
        icon:"success"
      });
      setAbout({name:"",email:"",phone:"",question:""})
      }
      catch(error){
        console.log(error);
        
      }
    }

return(
    <>
    <div className="contact-container">
       <h2 style={{textAlign:"center"}}> aboutus</h2>
        
        
            <form onSubmit={submitData}className="contact-form">
                <input type="text" placeholder="👤 Name" required />
                <input type="email" placeholder="📨 email" required />
                <input type="contact" placeholder="📞 phone" required />
                <textarea placeholder="❓ Question" rows="4" required></textarea>
                <button type="submit">Submit</button>

            </form>
   
    </div>
    

    

    
    </>
  )



} export default Aboutus