import React from "react";
import "./App.css";
import LandingPage from "./Components/LandingPage";
import { Routes, Route } from "react-router-dom";
import Adminportal from "./Components/Admin/Adminportal";
import Userportal from "./Components/Users/UsersPortal";
import Practise from "./Components/Practise";
import { ToastContainer } from "react-toastify";
// import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  return (
    <>
      <ToastContainer autoClose={2000} />

      <Routes>
        <Route element={<LandingPage />} path="/" />
        <Route element={<Adminportal />} path="/adminportal/*"></Route>
        <Route element={<Userportal/>} path="/userportal/*"></Route>
        {/* <Route element={<Practise/>} path="/"></Route> */}
      </Routes>
    </>
  );
};

export default App;
