const productModel = require("./model");

const display = async(req, resp)=>{
    try {
        const result = await productModel.find();
        resp.json(result);
    } catch (error) {
        console.log(error);
        
    }
}

const Insert = async(req, resp)=>{
    try {
        const data = new productModel({
            pname : req.body.pnamename,
            price : req.body.price,
            category : req.body.category,
            quantity : req.body.quantity
        });

    const result = await data.save();
    resp.json(result)
    } catch (error) {
        console.log(error);
        
    }
}



const Update = async(req,resp)=>{
     try {
    const result = await productModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true});

    resp.json(result);

    } catch (error) {
        console.log(error);
        
    }
}








const Delete = async(req,resp)=>{
     try {
    const result = await productModel.findByIdAndDelete(
        req.params.id);

    resp.json(result);
    
    } catch (error) {
        console.log(error);
        
    }
}


const Search = async(req,resp)=>{
     try {
    const result = await productModel.findById(
        req.params.id);

    resp.json(result);
    
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = {display, Insert , Update, Delete, Search}