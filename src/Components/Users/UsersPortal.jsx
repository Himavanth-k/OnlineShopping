import React from 'react'
import Navbar from '../Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from '../Home'
import Products from '../Products'
import Viewmore from '../ViewMore'
import DispUser from '../Admin/DispUser'
import CartItems from '../users/CartItems'

const UsersPortal = () => {
  return (
    <>
        <Navbar/>
        <Routes>
            <Route element={<Home/>} path='/' />
            <Route element={<Products/>} path='/products' />
            <Route element={<Viewmore/>} path='/viewmore/:id'/>
            <Route element={<DispUser/>} path='/users' />
            <Route element={<CartItems/>} path='/cartitems' />
        </Routes>
    </>
  )
}

export default UsersPortal