import { createContext, useState } from "react";
export const Counter = createContext(); //()its call hook with no initial value;

//its good practice to create context and provider in the same place and pass data there and export it with variable name
const CounterContext = ({ children }) => {
  const [count, setCount] = useState(10);
  return (
    <Counter.Provider value={{ count:count, setCount:setCount }}>{children}</Counter.Provider>
    
  );
};
export default CounterContext;
