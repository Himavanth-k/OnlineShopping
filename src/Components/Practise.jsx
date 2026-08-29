import React, { useState } from "react";

const Practise = () => {
  let [count, setCount] = useState(0);

  let inc = () => {
    if (count < 10) {
      setCount((prev) => prev + 1);
    } 
  };
  let dec = () => {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  };
  let resetBtn = () => {
    setCount(0);
  };

  return (
    <>
      <button onClick={inc} disabled={count>=10}>+</button>
      <h2>{count}</h2>
      <button onClick={dec} disabled={count<=0}>-</button>
      <button onClick={resetBtn}>Reset</button>
      {count==10 && <p>Limit Reached</p>}
      <button
        onClick={() => {
          setCount(count + 5);
        }}
      >
        Increase By 5
      </button>
    </>
  );
};

export default Practise;
