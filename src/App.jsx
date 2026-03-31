import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
// import Counter from "./Context/CounterContext";
import Card from "./Components/Card";
import Home from "./Components/Home";
import CounterContext from "./Context/CounterContext";
//import AuthContext from "./Context/AuthContext";

function App() {
  return (
    <>
      <h1>React class 11</h1>
      <h2>ContextAPI</h2>
      <p>
        ContextAPI is use for state management and is now a part of react and
        useContextAPI and ContextAPI are same thing
      </p>
      <p>
        ContextAPI allow ou to pass deeply through the component tree without
        manually passing props at every level(prop drilling)
      </p>
      <p>In short by using ContextAPI we can prevent prop drilling</p>
      <p>
        prop drilling means nested passing of prop means child to child to inner
        child prop pass karna
      </p>
      <h4>Setup for ContextAPI</h4>
      <p>First we createContext ......for creating context hook</p>
      <p>Then we useContext ..........for using context hook</p>
      <h2>React Context API</h2>
      <p>
        The Context API is a built-in React feature for managing and sharing
        "global" data across a component tree without the need to manually pass
        props down through every level (a problem known as "prop drilling"). It
        is ideal for application-wide settings that don't change frequently,
        such as UI themes, authentication status, or user preferences.
      </p>

      <h2>Key Concepts and Implementation</h2>
      <p>To use the Context API, three main elements are involved:</p>
      <ul>
        <li>
          <strong>createContext:</strong> A function from React that creates a
          Context object. This object comes with a Provider and a Consumer.
        </li>
        <li>
          <strong>Provider:</strong> A React component that wraps the parts of
          the component tree that need access to the shared data. It accepts a
          value prop, which can hold state, functions, or any data you want to
          share.
        </li>
        <li>
          <strong>useContext Hook:</strong> A modern React hook used in
          functional components to consume the value provided by the nearest
          Provider above it in the component tree. It simplifies access to the
          shared data. (The Context.Consumer component is a legacy method used
          for class components).
        </li>
      </ul>

      <h2>When to Use the Context API</h2>
      <p>The Context API is a powerful solution for specific scenarios:</p>
      <ul>
        <li>
          <strong>Global State Management:</strong> Perfect for data that many
          components need to access, like the current user, language settings,
          or a shopping cart.
        </li>
        <li>
          <strong>Avoiding Prop Drilling:</strong> It eliminates the cumbersome
          process of passing props through intermediate components that don't
          actually need the data.
        </li>
        <li>
          <strong>Simple to Medium-Sized Apps:</strong> It is simpler to use and
          requires less boilerplate code than external state management
          libraries like Redux, making it a good fit for smaller applications.
        </li>
        <li>
          <strong>Infrequently Updated Data:</strong> It works best with data
          that does not change at a high frequency, as all components consuming
          a context will re-render whenever the value in the provider changes.
        </li>
      </ul>
      {/* Conuter mein hamara hook store hy or ye provider hy or value leta hy or value name change nahi hoti or hum ny home or card ko counter mein wrap kia hy ab hum dono mei value ue kar sakty hein */}
      <CounterContext>
        {/* <AuthContext> */}
          <Home />
          <Card />
        {/* </AuthContext> */}
      </CounterContext>

      {/* Now adding or subracting in any one change in both q ky hum ny home oe card ko provider mein rap kia hy or same data ko multiple times use kia hy or prop sirf eik par pass kia hy or data multiple time access ho raha hy*/}
      {/* Context api means make data globally and can share it to multiple components and it save us from prop drilling ...........yani main data ko variable mein store karo or eik bar update karo to jahah bhi use kia hy har jagah par update ho jy ga ................its hook / feature of react ...react ny khud banaya hy ............redux ka alternative hy redux large scale ky liy hy or contextapi small scale ky liy  */}
      <h3>Extra notes :</h3>
      <p>Liquid layout means content spread on large screens</p>
      <p>Fixed layout means content dont spread on large screens</p>
      <p>
        Dynamic routing means a route which content chnages but the route remain
        same means agar post ap hy to details page har page ka same hy yani
        route same hy lykin content change hota hy yan id useparams t through
        change hoti hy .........useparams means parameter mein jo data aya hy
        .....eg: country/:name ............here :name is dyanmic routing means
        name change ho ga har country ky according lykin country route same rahy
        ga or name parameter hy
      </p>
    </>
  );
}

export default App;
