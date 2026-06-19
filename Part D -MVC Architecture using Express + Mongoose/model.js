const mongoose = require("mongoose");
const productSchema = mongoose.Schema({
    pname: {
        type:String,
        required:true
    },
    price : {
        type:Number,
        min:200,
        max:50000,
        required:true
    },
    category : {
        type:String,
        enum:["A","B","C","D"],
        required:true
    },
    quantity:{
        type:Number,
        min:100,
        required:true
    }
},

{timestamps:true}

);
const productModel = mongoose.model("products", productSchema);

module.exports = productModel;

