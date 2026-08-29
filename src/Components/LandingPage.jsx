import React, { useState } from "react";
import "../assets/styles/landingpage.css";
import AdminLogin from "./Admin/AdminLogin";
import UsersLogin from "./Users/UsersLogin";

const LandingPage = () => {
  let [bool, setBool] = useState(true);
  let handleBtn = () => {
    setBool(!bool);
  };
  return (
    <>
      <div className="landingpage">
        <div className="container">
          <div className="head">
            {bool ? <h2>ADMIN LOGIN</h2> : <h2>USERS LOGIN</h2>}
            <div className="btn">
              <button onClick={handleBtn} className={bool ? "left" : "right"}>
                {bool ? "Admin" : "User"}
              </button>
            </div>
          </div>
          <>{bool ? <AdminLogin /> : <UsersLogin />}</>
        </div>
      </div>
    </>
  );
};

export default LandingPage;