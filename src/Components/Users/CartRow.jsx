import React from "react";
import "../../assets/styles/cartitems.css";

const CartRow = ({ user, deleteItem, handleInc, handleDec }) => { 

  let { id, title, image, price, count } = user;

  let total = Math.floor(price * count * 90);

  return (
    <tr>
      <td>{title}</td>

      <td>
        <img src={image} alt="" />
      </td>

      <td>{price}</td>

      <td>
        <div className="qty-box">
          <button onClick={() => handleDec(id)}>-</button>
          <p>{count}</p>
          <button onClick={() => handleInc(id)}>+</button>
        </div>
      </td>

      <td>{total}</td>

      <td>
        <button onClick={() => deleteItem(id)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24"
            viewBox="0 0 24 24"
            width="24"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
          </svg>
        </button>
      </td>
    </tr>
  );
};

export default CartRow;