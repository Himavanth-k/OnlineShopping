import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const UsersLogin = () => {
  let [data, setData] = useState([]);
  let userapi = async () => {
    let usersapidata = await axios.get(`http://localhost:4000/users`);
    setData(usersapidata.data);
  };
  useEffect(() => {
    userapi();
  }, []);

  let allmail = data.map((elem) => elem.email); //console.log(allmail)
  let allpswd = data.map((elem) => elem.password); //console.log(allpswd)

  let [formdata, setFormdata] = useState({ email: "", password: "" });
  let handleInput = (e) => {
    let keyname = e.target.name;
    let keyvalue = e.target.value; // console.log(keyname,keyvalue)
    setFormdata({ ...formdata, [keyname]: keyvalue });
  };

  let navigate = useNavigate();
  let handlesubmit=(e)=>{
        e.preventDefault()
        let {email,password}=formdata
        let emailpos=allmail.indexOf(email)
        let err='solid 2px red'
        if(emailpos!==-1){
            if(allpswd[emailpos]===password){
                navigate(`/userportal`)
                toast.success('Login Successful')
            } else{
                e.target[1].style.border = err
            }
        } else{
            e.target[0].style.border = err
            toast.error(`Email is invalid`)
        }
    }
  return (
    <>
      <div className="users_login">
        <div className="formbox">
          <form onSubmit={handlesubmit}>
            <input
              type="email"
              placeholder="Enter Email"
              onChange={handleInput}
              name="email"
              value={formdata.email}
            />
            <input
              type="password"
              placeholder="Enter Password"
              onChange={handleInput}
              name="password"
              value={formdata.password}
            />
            <button>Users Login</button>
          </form>
          <Link> Forgot password? </Link>
        </div>
      </div>
    </>
  );
};

export default UsersLogin;
