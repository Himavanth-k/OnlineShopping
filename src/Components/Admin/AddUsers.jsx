import React, { useState } from "react";
import "../../assets/styles/addusers.css";
import axios from "axios";
import {  useNavigate } from "react-router-dom";

const AddUsers = () => {
  let [users, setUsers] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
    dateofbirth: "",
  });
  let handleInput = (e) => {
    let keyName = e.target.name
    let keyValue = e.target.value
      if (keyName === "rate" || keyName === "count") {
    setUsers({
      ...users
      
    });
    
  }
  else{
    setUsers({...users,[keyName]:keyValue})}
  };
  const navigate = useNavigate();
  let handleSubmit = (e)=>{
    e.preventDefault()
    let bool = window.confirm("Do you want to add this User")
    if(bool){
      axios.post('http://localhost:4000/users',users)
      alert("User is added")
      navigate("/adminportal/users")
    }
     else{
    alert("User is not added")
  }
    
  }
  return (
    <div className="add-users">
      <div className="formbox">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            required
            name="username"
            value={users.username}
            onChange={handleInput}
          />

          <input
            type="tel"
            name="phone"
            value={users.phone}
            placeholder="Enter Phone Number"
            onChange={handleInput}
          />

          <input
            type="email"
            placeholder="Enter Email"
            required
            name="email"
            value={users.email}
            onChange={handleInput}
          />

          <input
            type="password"
            placeholder="Enter Password"
            required
            name="password"
            value={users.password}
            onChange={handleInput}
          />
          <input
            type="password"
            placeholder="Enter DOB"
            required
            
            name="dateofbirth"
            value={users.dateofbirth}
            onChange={handleInput}
          />

          
          

          <button type="submit">Add User</button>
        </form>
      </div>
    </div>
  );
};

export default AddUsers;
