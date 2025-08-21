const express = require("express");
const mongoose = require("mongoose")
const app = express();
app.use(express.json());
let userData = null;

mongoose.connect("mongodb://localhost:27017").then(()=>console.log("connected"));
//schema
const userschema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
});

const user = mongoose.model("user",userschema)
app.post('\register',async (req,res)=>{
    const {name,email}=req.body;
    if(!name||!email){
        res.status(400).send('please fill all requiured fields');
    }

    else{
        res.json({
            popup:"registration sucessfull",
            "name":name
        });
    }

    // const newuser = new user ({name,password});
    // await newUser.save();

    // res.status(201).json({
    //     message:"user registered successfully",
    //     user:newuser
    // })
    

app.post('\login',req,res);{
   const {name,email}=req.body;
   userData={name,email};
   req.json({user:userData});
}
})

// app.get('\login',(req,res)=>{
//         res.json({user:userData})
//     }
// )

// app.use((req,res)=>{
//     //res.send;'registration code';
// })

app.listen(3000,()=>console.log('server running on port no: 3000'))


