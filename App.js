import React from "react";
import ReactDOM from "react-dom/client"

const parent = React.createElement("div", { key:"p1" , id: "parent" }, [
  React.createElement("div", { key:"k1", id: "child" }, [
    React.createElement("h1", {key:"h1-1"}, "I'm h1 tag"),
    React.createElement("h1", {key:"h1-2"}, "I'm h1 tag"),
  ]),
  React.createElement("div", { key:"p2" ,id: "child2" }, [
    React.createElement("h1", {key:"h1-11"}, "I'm h1 tag"),
    React.createElement("h1", {key:"h1-22"}, "I'm h1 tag"),
  ]),
]);

let root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent); 
