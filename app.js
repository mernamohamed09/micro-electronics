require("dotenv").config();
const express =require("express");
const app = express();

const mongoose = require("mongoose");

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

app.listen(Port, ()=>{
console.log(`server is running on ${Port}`)

});