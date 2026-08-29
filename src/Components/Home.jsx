import React from "react";
import "../assets/styles/home.css";
import { useNavigate, useLocation } from "react-router-dom";
// import bgvideo from "../assets/videos/bgvideo.mp4";

const Home = () => {

  let nav = useNavigate();
  let location = useLocation();

  let handleClick = () => {

    if (location.pathname.includes("adminportal")) {
      nav("/adminportal/products");
    } else {
      nav("/userportal/products");
    }

  };

  return (
    <div className="homepage">

      {/* Background Video */}
      <video autoPlay loop muted className="bg-video">
        <source src="bg.mp4" type="video/mp4" />
      </video>

      <div className="hero-text">
        <h1>WELCOME</h1>
        <p>Find the best products at the best prices.</p>

        <button className="shop-btn" onClick={handleClick}>
          Shop Now
          <img src="./cart_logo.png" alt="cart" />
        </button>
      </div>

    </div>
  );
};

export default Home;