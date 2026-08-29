import React, { useState } from "react";
import "../../assets/styles/addproduct.css";
import axios from "axios";
import { Navigate } from "react-router-dom";

const AddProduct = () => {
  let [newProduct, setNewproduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    rating: {
      rate: "",
      count: "",
    },
  });
  let handleInput = (e) => {
    let keyName = e.target.name
    let keyValue = e.target.value
      if (keyName === "rate" || keyName === "count") {
    setNewproduct({
      ...newProduct,
      rating: {
        ...newProduct.rating,
        [keyName]: keyValue,
      },
    });
  }
  else{
    setNewproduct({...newProduct,[keyName]:keyValue})}
  };
  let handleSubmit = (e)=>{
    e.preventDefault()
    let bool = window.confirm("Do you want to add this product")
    if(bool){
      axios.post('http://localhost:4000/products',newProduct)
      alert("Product is added")
      Navigate("/adminportal/products")
      
    }
     else{
    alert("Product is not added")
  }
    
  }
 

  return (
    <div className="add-products">
      
      <div className="formbox">
        <form action="" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Title"
            onChange={handleInput}
            name="title"
            required
          />
          <input
            type="number"
            placeholder="Enter Price"
            onChange={handleInput}
            name="price"
            required
          />
          <input
            type="text"
            placeholder="Enter Description"
            onChange={handleInput}
            name="description"
            required
          />
          {/* <input
            type="text"
            placeholder="Enter Category"
            onChange={handleInput}
            name=""
          /> */}
      <select name="category" id="" onChange={handleInput}>
        <option value="">Select Category</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelery</option>
      </select>
          <input
            type="text"
            placeholder="Enter Image URL"
            onChange={handleInput}
            name="image"
            required
          />
          <input
            type="number"
            placeholder="Enter Rating"
            min="0"
            max="5"
            onChange={handleInput}
            name="rate"
            required
          />
          <input
            type="number"
            placeholder="Enter Count"
            onChange={handleInput}
            name="count"
            required
          />
          <button>Add Product</button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;