import React from "react";
import { NavLink } from "react-router-dom";

const AdminNavbar = () => {
  return (
    <>
      <ul>
        <li>
          <NavLink to="/adminportal">HOME</NavLink>
        </li>
        <li>
          <NavLink to="/adminportal/products">PRODUCTS</NavLink>
        </li>
        <li>
          <NavLink to={"/adminportal/addproducts"}>ADD PRODUCTS</NavLink>{" "}
        </li>
        <li>
          <NavLink to={"/adminportal/users"}>USERS</NavLink>
        </li>
        <li>
          <NavLink to={"/adminportal/addusers"}>ADD USER</NavLink>
        </li>
        <li>
          <NavLink to={"/"}>LOGOUT</NavLink>
        </li>
      </ul>
    </>
  );
};

export default AdminNavbar;
