// import Header from "../Header";
// import Footer from "../Footer";
import styles from '../../css/user_login.module.css'
import { useState } from "react";
import {useNavigate} from "react-router-dom"
import axios from "axios";
const UserLogin = () => {
  const navigate=useNavigate()
  const [loginData,setLoginData]=useState({email:"",password:""})
  const URL="http://localhost:4000/user/UserLogin"
  const fetchData=(e)=>{
    setLoginData({...loginData,[e.target.name]:e.target.value})

  }
  const submitData= async(e)=>{
    e.preventDefault()
    try{
const serverResponse=await axios.post(URL,loginData)
console.log(serverResponse);
const msg=serverResponse.data.status
if (msg == "success") {
  // alert("Login Successful")
  localStorage.setItem("emailKey",serverResponse.data.token)
  navigate("/userhome")
  
}
else{
  alert("Invalid Credientials") // sweet alert lagana hai
}
    }
    catch(error){
      console.log(error);
      
    }

  }

  

  return (
    <>
     {/* <Header/> */}

    <div className={styles['login-page']}>
   
      
   <div className={styles['login-box']}>
    <form onSubmit={submitData}>
        <h1 className={styles['login-title']}>User Login</h1>
        <div className={styles['input-box']}>
            <span className={styles.icon}><i className='fas fa-envelope'></i></span>
            <input type="email"  name="email" value={loginData.email}  onChange={fetchData} required/>
            <label className={styles['input-box-label']} >Email</label>
        </div>
        <div className={styles['input-box']}>
            <span className={styles.icon}><i className="fas fa-lock"></i></span>
            <input type="password" name="password" value={loginData.password} onChange={fetchData} required/>
            <label className={styles['input-box-label']}>Password</label>
        </div>
        <button className={styles['login-button']} type='submit'>Login</button>
    </form>
   </div>
   </div>

   {/* <Footer/> */}
   </>

  )
}

export default UserLogin
