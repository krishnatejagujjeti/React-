/*const heading=React.createElement("h1",{id:"heading"},"hello world from React app.js");
const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);*/
const heading=React.createElement("div",{id:"parent"},[
    React.createElement("div",{id:"child1"},[
        React.createElement("h1",{},"I am an H1 element"),
        React.createElement("h2",{},"I am an H2 element")
]),
React.createElement("div",{id:"child2"},[
    React.createElement("h1",{},"I am an H1 element"),
    React.createElement("h2",{},"I am an H2 element")
])

]

);
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);