const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

//homepage
app.get("/", (req, res)=>{
    res.sendFile(path.join(__dirname, "public", "index.html"));
});


//products page
app.get("/products", (req, res)=>{
    res.sendFile(path.join(__dirname, "public", "products.html"));
});

//contact page
app.get("/contact", (req, res)=>{
    res.sendFile(path.join(__dirname, "public", "contact.html"));
});

app.listen(6767, ()=>{
    console.log("Server running at http://localhost:6767")
});