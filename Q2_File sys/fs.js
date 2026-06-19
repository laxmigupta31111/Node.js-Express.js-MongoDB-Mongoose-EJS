const fs = require('fs');

const data = "hellooo bachhooo!!!!";

fs.writeFile("./student.txt", data, (err)=>{
    if (err) {
        console.log(err);
        
    } else {
        console.log("helll");
        
    }
})

fs.readFile("./student.txt",(err,data)=>{
if (err) {
    console.log(err);
    
} else {
    console.log(data.toString());
    
}
})

const dataa = "Append";
fs.appendFile("./student.txt", data,(err) =>{
    if (err) {
        console.log(err);
        
    } else {
        console.log("data append..");
        
    }
});


fs.unlink("./student.txt",(err) =>{
    if (err) {
        console.log(err);
        
    } else {
        console.log("data Deleted..");
        
    }
});
