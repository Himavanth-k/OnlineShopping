import React from 'react'
import '../assets/styles/navbar.css'
import { NavLink, useLocation } from 'react-router-dom'
import AdminNavbar from './Admin/AdminNavbar'
import UsersNavbar from './Users/UsersNavbar'

const Navbar = () => {
    let location = useLocation() //console.log(location)
    let path = location.pathname
    let bool=path.startsWith('/adminportal')
  return (
    <>
      <div className="navbar">
        <div className="logo">
            <img src="./logo.png" alt="" height="700px"/>
        </div>
        <div className="links">
            {bool ? <AdminNavbar/> : <UsersNavbar/>}
        </div>
      </div>
    </>
  )
}

export default Navbar
