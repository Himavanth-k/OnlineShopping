import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
// import '../assets/styles/disusers.css'

const DispUser =  () => {
  let location = useLocation()
  let path_bool = location.pathname.startsWith("/adminportal")
  let [users,setUsers]=useState([])
  
  let api = async ()=> {
    let fetch = await axios.get("http://localhost:4000/users")
    setUsers(fetch.data);
  }
  useEffect(()=>{
    api()
  },[])

  
  
    return (
      

  <div style={{ padding: "20px" }} className='dispuse'>
      <h2>User List</h2>

      <table border="1" cellPadding="10" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Phone</th>
              {path_bool && <th>Email</th>}
              {path_bool && <th>Password</th>}
              {path_bool && <th>Date of Birth</th>}
            
            
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
              <tr key={user.id}> 
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.phone}</td>
                {path_bool &&<td>{user.email}</td>}
                {path_bool &&<td>{user.password}</td>}
                {path_bool && <td>{user.dateofbirth}</td>}
                
                
               

              </tr>
          ))}
        </tbody>
      </table>
    </div>
);
  
}

export default DispUser