import React from "react";

import ReactDOM from "react-dom/client";


//React element  =>ReactElement-js- object=> HTMLelement(render)
// creating an element in react 



// jSX

//JSX=> React.createElement=>ReactElement-JS Object => HTMLElement(render)

const jsxHeading =<h1 className="head"> Hello React using JSX</h1>;
console.log(jsxHeading);
const root =ReactDOM.createRoot(document.getElementById("root"));
root.render(jsxHeading)  ;