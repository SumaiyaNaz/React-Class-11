import React from "react";
import { useContext } from "react";
import {Counter} from "../Context/CounterContext";

const Card = () => {
  const {count , setCount} = useContext(Counter); //Counter is the context name  are using
  //useContext ki brackets mein context name likhna hy
  // console.log(Counter); its object
  // console.log(count); its object having two things initial value and function

  return (
    <>
    <div style={{backgroundColor:'yellow',height:'40vh'}}>
      <div>Card</div>
      {/* Count is object name and its property name is also count */}
      <div>{count}</div>
      <button onClick={()=>setCount(count - 1)}>-</button>
      </div>
    </>
  );
};

export default Card;
