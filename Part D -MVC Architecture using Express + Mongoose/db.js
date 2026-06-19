const mongoose = require("mongoose");
const connectdb = () =>{
    mongoose
    .connect("mongodb://localhost:27017/Products")

    .then (()=>{
        console.log("Connected!!! ");
    })
    .catch((error)=>{
        console.log(error);

    });
}

module.exports = { connectdb}