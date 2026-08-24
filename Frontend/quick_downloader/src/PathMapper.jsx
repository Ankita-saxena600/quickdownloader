import{BrowserRouter,Routes,Route} from "react-router-dom"
import App from "./App.jsx"
import ContactUs from "./component/ContactUs.jsx"
import AboutUs from "./component/AboutUs.jsx"
import UserRegistration from "./component/user/UserRegistration.jsx"
import AllContacts from "./component/admin/AllContacts.jsx"
import FeedBack from "./component/FeedBack.jsx"
import UserLogin from "./component/user/UserLogin.jsx"
 import UserHome from "./component/user/UserHome.jsx"
import AdminLogin from "./component/admin/AdminLogin.jsx"
import AllFeedback from "./component/admin/AllFeedback.jsx"
import AdminHome from "./component/admin/AdminHome.jsx"
import Youtube_downloader from "./component/user/Youtube_downloader.jsx"
import {ToastContainer} from 'react-toastify'; // today
import 'react-toastify/dist/ReactToastify.css';  // today
import Insta_downloader from "./component/user/Insta_downloader.jsx"
function PathMapper(){
    return(
        <>
        <ToastContainer/>
    <BrowserRouter>
        <Routes>
        
        <Route path="/" element={<App/>}></Route>
        <Route path="/contactus" element={<ContactUs/>}></Route>
         <Route path="/aboutus" element={<AboutUs/>}></Route> 
         <Route path="/user_registration" element={<UserRegistration/>}></Route>
         <Route path="/allContacts" element={<AllContacts/>}></Route>
         <Route path="/feedback" element={<FeedBack/>}></Route>
         <Route path="/userlogin" element={<UserLogin/>}></Route>
          <Route path="/userhome" element={<UserHome/>}></Route> 
          <Route path="/adminlogin" element={<AdminLogin/>}></Route> 
          <Route path="/allfeedback" element={<AllFeedback/>}></Route> 
          <Route path="/adminhome" element={<AdminHome/>}></Route> 
          <Route path="/youtube_downloader" element={<Youtube_downloader/>}></Route> 
          <Route path="/insta_downloader" element={<Insta_downloader/>}></Route> 

          {/* <Route path="/downloader" element={<Downloader/>}></Route>  */}
         
    
        
        </Routes>
        
        
        </BrowserRouter>
        
        </>
    )
}
export default PathMapper