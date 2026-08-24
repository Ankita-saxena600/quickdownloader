
import Header from "./component/Header"
import ContactUs from "./component/ContactUs"

import { Link } from "react-router-dom"

function App()
{
  return(
    <>
     <div style={{ color:"black",backgroundColor:"cyan",width:"100%",height:"50%"}}>
      <h1 style={{textAlign:"center"}}>Quick Downloader</h1>
       </div>
      <div><Header/></div>

      <Link to="/user_registration">
    <div style={{border:"4px solid black",backgroundImage:"linear-gradient(to left,#191654,#191654)",padding:"10px",boxShadow:"10px 10px 5px black"}}>
      <h1 style={{textAlign:"center"}}>UserRegistration</h1>
      </div>
    </Link>
    
      <h1>this</h1>
       


      
   </>
  )

}
export default App