import React from 'react'
import Navbar from '../Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from '../Home'
import Products from '../Products'
import ViewMore from '../ViewMore'
import AddProduct from './AddProduct'
import AddUsers from './AddUsers'
import UserPortal from './DispUser'
import DispUser from './DispUser'

const AdminPortal = () => {
  return (
    <div>
        <Navbar/>
        <Routes>
          <Route element={<Home/>} path="/"/>
          <Route element={<Products/>} path="/products"/>
          <Route element={<ViewMore/>} path="/viewmore/:id"/>
          <Route element={<AddProduct/>} path="/addproducts"/>
          <Route element={<DispUser/>} path="/users"/>
          <Route element={<AddUsers/>} path="/addusers"/>
          {/* <Route element={<DispUser/>} path='/users' /> */}
        </Routes>
    </div>
  )
}

export default AdminPortal