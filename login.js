const express = require("express");
const app = express();
app.use(express.json());
app.post('\login',(req,res)=>{
    const{name,password}=req.body;
    if(!name||!password){
    res.status(400).send('please fill all required fields');
    }
    else{
        res.json({
            "message":"logged in sucessfully",
            "name":name
        });
    }
    app.get('\register')
    res.json({user:userData})
})



app.use((req,res)=>{
    res.send('my first code');
})

app.listen(8000,()=>console.log('server running on port no: 8000'));