import React from 'react'
import { NavLink } from 'react-router-dom'

const UsersNavbar = () => {
  return (
    <>
        <ul>
            <li><NavLink to='/userportal'>HOME</NavLink></li>
            <li><NavLink to='/userportal/products'>PRODUCTS</NavLink></li>
            <li><NavLink to={'/userportal/users'}>USERS</NavLink></li>
            <li><NavLink to={'/userportal/cartitems'} title="cart items">CART ITEMS</NavLink></li>
            <li><NavLink to={'/'}>LOGOUT</NavLink></li>
        </ul>
    </>
  )
}

export default UsersNavbar