// import React from "react";
import { useState } from "react";

const NameChangeEx = () => {
  const [name, setName] = useState("Sunil");

  function changeName() {
    setName("Shaikh");
    console.log(name);
  }

  return (
    <>
      <center>
        {" "}
        <h1>Name Change Appication</h1>
      </center>
      <h1>Name : {name}</h1>
      <button onClick={changeName}>Change Name</button>
    </>
  );
};
export default NameChangeEx;
