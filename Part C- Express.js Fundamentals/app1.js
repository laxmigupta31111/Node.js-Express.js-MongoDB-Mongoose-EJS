const express = require('express');
const app = express();
app.get("/", (req, resp)=>{
    resp.end("  Home!!!!  ");
})

app.get("/about", (req, resp)=>{
    resp.end(" About Page!!!  ")
})

app.use((req, resp, next)=>{
    resp.end("Error!!!")
})

app.listen(4000,()=>{
    console.log("Running...");
    
})