require("dotenv").config();
const express =require("express");
const app = express();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
app.use(express.json());

const Port = process.env.Port ||3000;

async function dbconnection(){


    try {
        await mongoose.connect(process.env.URL)
        console.log(process.env.URL);
        
        console.log('Connected!');

    } catch (error) {
        console.log(err);
        
    }
}
dbconnection();


const User=require("./models/User");

app.post("/registere",async (req,res) =>{
    try {
        const {username, email,password,role} = req.body;
        // return console.log(req.body);
        

        if(!username|| !email|| !password) {
            return res.status(400).json({
        msg: "Invalid data"});
            }
 
        const existUser = await User.findOne({email});

        if(existUser) return res.status(400).json({msg: "Account Already Exist"})

            const hashPassword = await bcrypt.hash(password, 10)
            const user = await User.create({
            
            username,
            email,
            password: hashPassword,
            role
                
            });

    res.status(201).json({
        msg: "Done Created User",
        data: user,
    });

    } catch (error) {
        console.log(error);
        
    }
});

app.post("/login", async(req,res) =>{
    try {
         const {email, password} = req.body

         if(!email|| !password)
            return res.status(400).json({
        msg: "Invalid data"});

        const user = await User.findOne({email});

        if(!user) return res.status(404).json({msg: "Your Account Not Found Please Create Account"});
         const matchPassword = await bcrypt.compare(password, user.password);
         if(!matchPassword) return res.status(400).json({ msg: "Invaild Password"});

         res.status(200).json({
            msg: "Successful Login"
         })
     } catch (error) {
        
    }
})

app.listen(Port, ()=>{
console.log(`server is running on ${Port}`)

});