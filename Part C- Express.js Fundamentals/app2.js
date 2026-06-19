const express = require("express");
const { log } = require("node:console");

const app = express();
app.use(express.json())
app.get("/", (req,resp)=>{
    resp.end("home..")
})

app.post("/about", (req,resp)=>{
    const data = req.body;
    console.log(data);
    resp.json("about..")

})

app.listen(4000, ()=>{
    console.log("runnning..");
    
})



