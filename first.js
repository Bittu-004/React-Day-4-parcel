import React from "react";
import ReactDOM from "react-dom/client"

const ele1 = <h1>Hello Coder Army</h1>

function greet(name) {
    return <h2>Ram Ram Ji {name}</h2>
}

// First letter of function should be capital---> rule of jxs not react this is to differenciate betwween html tag or user defined tag
function Geet(){
    return <h1>Jai Mata Di</h1>
}

const ele3 = <Geet/>
// How to pass argument in this

// function Geet(){
//     return <h1>Jai Mata Di {props.name} {props.age}</h1>  --> to print name and age
// }
// const ele2 = <Geet name="bittu" age="21"/> ---> name="bittu" age="21"


const Root = ReactDOM.createRoot(document.getElementById('root'));
// Root.render(greet("Bittu"));
Root.render(ele3);