const express = require('express');
const mongoose = require('mongoose');

//Creating Server in Express
const app = express();

app.use(express.json());

let productSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please Give the Name for Product"],
        min:[2,"Please make it 2 character"]
    },
    price:{
        type:Number,
        required:[true,"Please Give the Price for Product"],
        min:[100,"Minimum Price should be Hundred"],
        max:[300000,"Maximum Price cannot be More than 300000"]
    },
    quantity:{
        type:Number,
        required:[true,"Please Give the Quantity for Product"],
        min:[10,"Minimum pieces should be 10"],
        max:[1000,"Maximum pieces cannot be more than 1000"]
    },
    category:{
        type:String,
        enum:["Clothing","HouseHold","Electronics"],
        required:[true,"Please Give Category of Product"]
    }
})

//Model Creation (or) Collection Creation
let productModel=mongoose.model("products",productSchema)

//creating the End Points

//Get All Products
app.get("/products",(req,res)=>{
    productModel.find()
    .then((data)=>res.send(data))
    .catch((err)=>console.log(err))
})


//Post method
app.post("/products",(req,res)=>{
    let body = req.body;
    productModel.create(body)
    .then(()=>{
        res.send({message:"Product Added Successfully"}) 
    })
    .catch((err)=>{
        console.log(err)
    })
})


//Put method
app.put("/products",(req,res)=>{
    res.send("Product Updated")
})


//Patch method
app.patch("/products",(req,res)=>{
    res.send("Specific Field is Updated")
})


//Delete method
app.delete("/products",(req,res)=>{
    res.send("Product Deleted")
})



///////////For Recipe

let recipeSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please Give the Name for Recipe"],
        min:[2,"Minimum Character should be 2"]
    },
    price:{
        type:Number,
        required:[true,"Please Give the Price for Recipe"],
        min:[100,"Minimum Price should be 100"],
        max:[10000,"Maximum price cannot be more than 10000"]
    },
    quantity:{
        type:Number,
        required:[true,"Please Give the Quantity for Recipe"],
        min:[100,"Minimum Quantity should be 100"],
        max:[500,"Maximum Quantity cannot be more than 500"],
    },
    category:{
        type:String,
        enum:["Veg","NonVeg"],
        required:[true,"Please Give the Category for Recipe"]
    }
})


let recipeModel=mongoose.model("recipes",recipeSchema)

//Get method for Recipe
app.get("/recipes",(req,res)=>{
    recipeModel.find()
    .then((data)=>res.send(data))
    .catch((err)=>console.log(err))
})

//Post method for Recipe
app.post("/recipes",(req,res)=>{
    let body=req.body;
    recipeModel.create(body)
    .then(()=>{
        res.send({message:"Recipe Added Successfully"})
    })
    .catch((err)=>{
        console.log(err)
    })
})



//Connecting MongoDB
mongoose.connect("mongodb://localhost:27017/Raji")
.then(()=>{
    console.log("Connected To MongoDB")
})
.catch((err)=>{
    console.log(err)
})


//Connecting to Port Number
app.listen(7175,()=>{
    console.log("Server is Running on Port 7175")
})