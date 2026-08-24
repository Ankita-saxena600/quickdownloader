// import Header from "../Header"
// import Swal from "sweetalert2";
// import React, { useState } from "react";
// import axios from "axios";

// function UserRegistration() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//     age: "",
//     address: "",
//     picture: null,
//   });
//   const URL="http://localhost:4000/user/register"
//   const handleChange = (e) => {
//    // setFormData({...formData,[e.target.name]:e.target.value})
//    // console.log(formData);}

//    // async function submitData =(e)=>{
//    //    e.preventDefault()
//    //    try{
//    //       const serverResponse=await axios.post(formData)
//    //       console.log(serverResponse);
         
//    //       Swal.fire({
//    //          title:"registration detailed",
//    //          text:serverResponse.data.message,
//    //          icon:"success"
//    //       })
//    //       setFormData({name:"",email:"",password:"",phone:"",age:"",address:"",picture:""})
//    //    }
//    //    catch(error){
//    //  console.log(error);
    
//    //    }
//    // }
   
//   const { name, value, type, files } = e.target;
//     if (type === "file") {                                 // (if type ==="file"){console.log(files[0])setPic(files[0])}
//        setFormData({ ...formData, [name]: files[0] });
//     } else {
//        setFormData({ ...formData, [name]: value });   // in case of that we use reg data and set reg data
//      }
//    };

//    const handleSubmit = (e) => {
// //     e.preventDefault();
//      // Log form data except image
//      console.log("Form Data:", formData);   // const formData =new FormData();
//     alert("Form submitted!")
//    };

//   return (
//    <>
//    <Header/>
   
//     <div style={{ maxWidth: "500px", margin: "auto", padding: "20px", border: "6px solid blue", borderRadius: "30px" ,backgroundColor:"lightblue",color:"black",textAlign:"center"}}>
      
//       <h2 style={{textAlign:"center"}}>User Registration</h2>
//       <form onSubmit={handleSubmit}>

//         <label>Name:</label><br />
//         <input type="text" name="name" value={formData.name} onChange={handleChange} required /><br /><br />

//         <label>Email:</label><br />
//         <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br /><br />

//         <label>Password:</label><br />
//         <input type="password" name="password" value={formData.password} onChange={handleChange} required /><br /><br />

//         <label>Phone:</label><br />
//         <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required /><br /><br />

//         <label>Age:</label><br />
//         <input type="number" name="age" value={formData.age} onChange={handleChange} required /><br /><br />

//         <label>Address:</label><br />
//         <textarea name="address" value={formData.address} onChange={handleChange} rows="4" required></textarea><br /><br />

//         <label>Upload Picture:</label><br />
//         <input type="file" name="picture" accept="image/*" onChange={handleChange} required /><br /><br />  

//         <button type="submit">Register</button>
//       </form>
      
//     </div>
//       </>
//   );
// }

// export default UserRegistration  



// // for (const key in regData){formData.append(key,regData[key])}   to set all value of object
//  // if (pic){formData.append("pic",pic)}
//  // for (let[key,value] of formData.entries(){console.log(`${key}:`,value)})import React, { useState } from "react";






import { useState } from 'react';
import axios from 'axios'
function UserRegistration() {

  const [regData, setRegData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    city: "",
    address: "",
    //gender: ""
  })
  const [pic, setPic] = useState(null)

  const fetchData = (e) => {
    const { name, value, type, files } = e.target;//destructrue

    if (type === "file") {
      console.log(files[0])
      setPic(files[0]);

    }
    else {
      setRegData({ ...regData, [name]: value });
    }

  };//Fetch Data close



  const submitData = async (e) => {

    e.preventDefault()
    alert("in submit")
    console.log(pic);
    //setting all data in formData object
    const formData = new FormData();
    for (const key in regData) {
      formData.append(key, regData[key]);//to set all value from object
    }
    if (pic) {
      formData.append("pic", pic);
    }

    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }
    const URL = "http://localhost:4000/user/register"
    try {

      const serverResponse = await axios.post(URL, formData)
      console.log(serverResponse);

    }
    catch (error) {

      console.log(error);

    }

  }//submit data close



  return (
    <>
      {/* <Header/> */}
      <div className="w-100 text-center">
        <h1>User Registration</h1>
      </div>

      <div className="row justify-content-center align-items-center h-50 w-100">
        <div className="col-md-6 pt-2">
          <form onSubmit={submitData}>
            {/* Email Input */}
            <div className="input-group mb-3">
              <span className="input-group-text">
                <i className="fas fa-envelope-square"></i>
              </span>
              <div className="form-floating">
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="email"
                  name="email"
                  value={regData.email}
                  onChange={fetchData}
                />
                <label htmlFor="email">Email</label>
              </div>
            </div>

            {/* Password Input */}
            <div className="input-group mb-3">
              <span className="input-group-text">
                <i className="fas fa-key"></i>
              </span>
              <div className="form-floating">
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="password"
                  name="password"
                  value={regData.password}
                  onChange={fetchData}
                />
                <label htmlFor="password">Password</label>
              </div>
            </div>

            {/* Username Input */}
            <div className="input-group mb-3">
              <span className="input-group-text">
                <i className="fas fa-user-circle"></i>
              </span>
              <div className="form-floating">
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="username"
                  name="name"
                  value={regData.name}
                  onChange={fetchData}
                />
                <label htmlFor="uname">Name</label>
              </div>
            </div>

            {/* Phone Input */}
            <div className="input-group mb-3">
              <span className="input-group-text">
                <i className="fas fa-phone"></i>
              </span>
              <div className="form-floating">
                <input
                  type="tel"
                  className="form-control"
                  id="phone"
                  placeholder="phone"
                  name="phone"
                  value={regData.phone}
                  onChange={fetchData}
                />
                <label htmlFor="phone">Phone</label>
              </div>
            </div>

            {/* Address Input */}
            <div className="input-group mb-3">
              <span className="input-group-text">
                <i className="fas fa-map"></i>
              </span>
              <div className="form-floating">
                <textarea
                  className="form-control"
                  id="address"
                  placeholder="address"
                  name="address"
                  value={regData.address}
                  onChange={fetchData}
                />
                <label htmlFor="address">Address</label>
              </div>
            </div>

            {/* Gender Radio Buttons */}
            {/* <div className="text-center mb-3">
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="male"
                  value="male"
                  checked={regData.gender === "male"}
                  onChange={fetchData}
                />
                <label className="form-check-label" htmlFor="male">
                  Male
                </label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="female"
                  value="female"
                  checked={regData.gender === "female"}
                  onChange={fetchData}
                />
                <label className="form-check-label" htmlFor="female">
                  Female
                </label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="other"
                  value="other"
                  checked={regData.gender === "other"}
                  onChange={fetchData}
                />
                <label className="form-check-label" htmlFor="other">
                  Other
                </label>
              </div>
            </div> */}

            {/* City Dropdown */}
            <div className="input-group mb-3">
              <span className="input-group-text">
                <i className="fas fa-map-marker-alt"></i>
              </span>
              <select
                className="form-select"
                aria-label="Default select example"
                name="city"
                value={regData.city}
                onChange={fetchData}
              >
                <option value="">Select City</option>
                <option value="lucknow">Lucknow</option>
                <option value="Delhi">Delhi</option>
                <option value="varanasi">Varanasi</option>
              </select>
            </div>

            {/* File Input */}
            <div className="input-group mb-3">
              <span className="input-group-text">
                <i className="fas fa-user"></i>
              </span>
              <div className="form-floating">
                <input
                  type="file"
                  name="pic"
                  className="form-control"
                  onChange={fetchData}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button className="btn btn-primary">Submit</button>
            </div>
          </form>
        </div>
      </div>

    </>
  );
}

export default UserRegistration;
