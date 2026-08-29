import axios from "axios";
import React, { useEffect, useState } from "react";
import "../assets/styles/products.css";
import { useLocation, useNavigate } from "react-router-dom";

const Products = () => {
  let location = useLocation()
  let bool = location.pathname.startsWith('/adminportal')
  let [products, setProduct] = useState([]);
  let [filterData, setFilterdata] = useState([]);

  let fetchApi = async () => {
    let apidata = await axios.get("http://localhost:4000/products");
    setProduct(apidata.data);
    setFilterdata(apidata.data);
  };
  // npx json-server --watch src/jsondata/appdata.json --port 4000
  useEffect(() => {
    fetchApi();
  }, []);
  // console.log(products);

  // let mens = products.filter((elem)=>{
  //   return(elem.category =="men's clothing")
  // })
  // console.log(mens);

  let handleClick = (e) => {
    let res = e.target.innerText;
    let final = products.filter((elem) => {
      return elem.category === res;
    });
    setFilterdata(final);
  };

  let handleDelete = (id) => {
    let bool = confirm("Do you want to delete this product");
    if (bool) {
      axios.delete(`http://localhost:4000/products/${id}`);
      alert("Product is Deleted");
    } else {
      alert("Product is not Deleted ");
    }
    window.location.reload()
  };

  let navigate=useNavigate()
  let handleViewMore = (id)=>{
    if(bool)
    navigate(`/adminportal/viewmore/${id}`)
  else
    navigate(`/userportal/viewmore/${id}`)

  }

  return (
    <div className="products">
      <div className="category">
        <ul>
          <li onClick={handleClick}>men's clothing</li>
          <li onClick={handleClick}>women's clothing</li>
          <li onClick={handleClick}>electronics</li>
          <li onClick={handleClick}>jewelery</li>
        </ul>
      </div>
      <div className="cards">
        {filterData.map((elem) => {
          let { id, title, image } = elem;

          return (
            <div className="card">
              <h1>{title}</h1>
              <h1>
                <img src={image} alt="" />
              </h1>
              <button onClick={()=>{handleViewMore(id)}}>ViewMore</button>
              {bool && <button onClick={()=>{handleDelete(id)}}>Delete</button>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
