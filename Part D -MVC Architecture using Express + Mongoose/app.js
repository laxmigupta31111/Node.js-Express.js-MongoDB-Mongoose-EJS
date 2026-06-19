const express = require("express");

const {connectdb} = require("./db");

const router = require("./router");

const app = express();

connectdb();
app.use(express.json());

app.use("/",router);

app.listen(4000, () => {
    console.log("Running....");
    
});