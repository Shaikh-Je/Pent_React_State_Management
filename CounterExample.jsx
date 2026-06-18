///////// Counter Application /////////////////////////////
// import React from "react";
import { useState } from "react";


const CounterExample = () => {
  const [count, setCount] = useState(0);

  function inc() {
    setCount(count + 1);
  }
  function dec() {
    if (count > 0) setCount(count - 1);
  }
  function reset() {
    setCount(0);
  }

  return (
    <>
      <center>
        <h1>Counter Application</h1>
      </center>
      <h1>Count : {count}</h1>
      <button onClick={inc}>Increment</button>
      <button onClick={dec}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </>
  );
};

export default CounterExample;
