import axios from "axios";
import React, { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import "../assets/styles/viewmore.css";
import CloseIcon from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton';
import { Icons } from "react-toastify";

const ViewMore = () => {
  let location = useLocation()
  let bool = location.pathname.startsWith("/adminportal")
  let nav=useNavigate()
  let params = useParams();
  let productId = params.id;
  // console.log(productId);
  let [card, setCard] = useState({});
  let fetchApi = async () => {

    let productData = await axios.get(
      `http://localhost:4000/products/${productId}`,
    );
    setCard(productData.data);
  };
  useEffect(() => {
    fetchApi();
  }, []);
  let { title, image, price, description, category, rating } = card;
  let rate = rating?.rate;
  let count = rating?.count;

  let closeCard = ()=>{
    if(bool){
      nav('/adminportal/products')
    }
    else{
      nav("/userportal/products")
    }
  }
  let addtocart = ()=>{

    let bool = window.confirm("Do you want to add the product to cart ")
    if (bool){
      axios.post("http://localhost:4000/cart",card)
      alert("Product is added to cart")
      nav("/userportal/cartitems")

    }
  }

  return (
    <>
      <div className="viewmore">
        <div className="left">
          <div className="title"><h2>{title}</h2></div>
          <div className="image">
            <img src={image} alt="" />
          </div>
        </div>
        <div className="right">
          <IconButton 
    onClick={closeCard} 
    style={{position:"absolute", right:"100px", top:"100px"}}
  >
    <CloseIcon />
  </IconButton>
          <div className="title">
            <h1>{title}</h1>
          </div>
          <div className="inner_right">
          <div className="description">{description}</div>
          <div className="category">{category}</div>
          </div>
            <div className="price">{price*90}.00/-</div>
          <div className="rating">
            {rate} ({count})
          </div>
          <button onClick={addtocart}>
            Add To Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default ViewMore;
