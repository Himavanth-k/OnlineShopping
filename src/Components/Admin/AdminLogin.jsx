import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./adminlogin.css"

const AdminLogin = () => {
  let [formData, setFormdata] = useState({ email: "", password: "" });
  let [password,setPassword] = useState(false)
  let errMsz = useRef()
  let navigate = useNavigate()
  let handleInput = (e) => {
    let keyName = e.target.name;
    let keyValue = e.target.value;
    // console.log(keyName, keyValue);
    setFormdata({ ...formData, [keyName]: keyValue });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    // console.log(formData);


    //collecting data from form input
    let {email,password}=formData

    //creating admin credentials
    let credentials={
      adminMail:"admin@gmail.com",
      adminPswd:"Admin@123"
    }
    let {adminMail,adminPswd}=credentials

    //check input data and credentials
    if(email === adminMail && password===adminPswd){
      navigate("/adminportal")
    }
    else{
      e.target[0].style.border="1px solid red"
      e.target[1].style.border="1px solid red"
      errMsz.current.innerText = `Email or Password is not Matched`
      
    }
    setFormdata({ email: "", password: "" })


    
  };
  let handlePassword = ()=>{
    setPassword(!password)
  }
  return (
    <>
      <div className="admin_login">
        <div className="formbox">
          <form action="" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter Email address"
              onChange={handleInput}
              name="email"
              value={formData.email}
            />
            <input
              type={password?"text":"password"}
              placeholder="Enter Password"
              onChange={handleInput}
              name="password"
              value={formData.password}
            />
            <div ref={errMsz} style={{color:"red",fontSize:"small",textAlign:"right",marginRight:"5%"}}></div>
            <button>Admin Login</button>
          </form>
            <button onClick={handlePassword}>Show Password</button>
          {/* use link tag because if we use 'a' tag then page refreshes again and again */}
          <Link>Forgotten Password?</Link>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
