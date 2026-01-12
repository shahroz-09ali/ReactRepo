const parent = React.createElement("div", {id: "parent"}, [ 
    React.createElement("div", {id: "child"}, 
        [React.createElement("h1", {}, "I am h1 tag inside child div"), 
         React.createElement("h2", {}, "I am h2 tag inside child div")]
),
     React.createElement("div", {}, 
        [React.createElement("h1", {}, "I am h1 tag inside child div"), 
         React.createElement("h2", {}, "I am h2 tag inside child div")]
    )
]);
console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));  
root.render(parent);