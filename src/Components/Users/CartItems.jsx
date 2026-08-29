import axios from "axios";
import React, { useEffect, useState } from "react";
import "../../assets/styles/cartitems.css";
import CartRow from "./CartRow";
import { toast } from "react-toastify";

const CartItems = () => {
  let [item, setItem] = useState([]);
  let [grandTotal, setGrandtotal] = useState(0);

  let api = async () => {
    let fetch = await axios.get("http://localhost:4000/cart");
    let data = fetch.data.map((elem) => {
      return { ...elem, count: 1 };
    });
    setItem(data);
  };

  useEffect(() => {
    api();
  }, []);

  useEffect(() => {
    let total = 0;
    item.forEach((elem) => {
      total = total + Math.floor(elem.price * elem.count * 90);
    });
    setGrandtotal(total);
  }, [item]);

  let handleDelete = (id) => {
    let bool = window.confirm("Do you want to delete this product");
    if (bool) {
      axios.delete(`http://localhost:4000/cart/${id}`);
      toast.dark("Product deleted successfully");
      window.location.reload();
    } else {
      toast.dark("Product not deleted");
    }
  };

  let handleInc = (id) => {
    let updated = item.map((elem) => {
      if (elem.id === id) {
        return { ...elem, count: elem.count + 1 };
      }
      return elem;
    });
    setItem(updated);
  };

  let handleDec = (id) => {
    let updated = item.map((elem) => {
      if (elem.id === id && elem.count > 1) {
        return { ...elem, count: elem.count - 1 };
      }
      return elem;
    });
    setItem(updated);
  };

  return (
    <div className="cart-container">
      {item.length === 0 ? "" : <h2 className="cart-title">Cart Items List</h2>}

      <table className="cart-table">
        <thead>
          {item.length === 0 ? (
            ""
          ) : (
            <tr>
              <th>Title</th>
              <th>Image</th>
              <th>Price($)</th>
              <th>Quantity</th>
              <th>Total Price(₹)</th>
              <th>Delete</th>
            </tr>
          )}
        </thead>

        <tbody>
          {item.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                Cart is Empty
              </td>
            </tr>
          ) : (
            item.map((elem) => (
              <CartRow
                key={elem.id}
                user={elem}
                deleteItem={handleDelete}
                handleInc={handleInc}
                handleDec={handleDec}
              />
            ))
          )}
        </tbody>
      </table>

      {item.length === 0 ? (
        ""
      ) : (
        <h3 style={{ textAlign: "center", marginTop: "20px" }}>
          Grand Total : ₹ {grandTotal}
        </h3>
      )}
    </div>
  );
};

export default CartItems;