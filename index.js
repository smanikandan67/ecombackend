// const express=require("express");
// const cors=require("cors");
// const { default: mongoose } = require("mongoose");
// const mangoose = require("mongoose");

// require("dotenv").config()
// const PORT=process.env.PORT 
// const app=express();
// app.use(cors());
// app.listen(PORT)

// const database  = [
//     {
//         "orderID": "101",
//         "orderLoc": "Salem",
//         "orderStatus": "confirmed",
//         "orderPay": "online",
//         "orderPrice": "45990",
//         "orderName": "naveen",
//         "orderContact": "9845678095",
//         "order_date": "01/10/2026",
//         "order_time": "11:00:00",
//         "shipped_date": "02/10/2026",
//         "Shipped_time": "09:15:00",
//         "dilivered_date": "05/10/2026",
//         "dilivered_time": "12:30:00",
//         "shippment_loc": "Salem",
//         "transistion_loc": "Attur",
//         "transistion_date": "03/10/2026",
//         "transistion_time": "05:55:00",
//         "order_product": "HP Laptop 15",
//         "product_image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
//     },
//     {
//         "orderID": "102",
//         "orderLoc": "Chennai",
//         "orderStatus": "shipped",
//         "orderPay": "COD",
//         "orderPrice": "18999",
//         "orderName": "tamil",
//         "orderContact": "9836778686",
//         "order_date": "02/10/2026",
//         "order_time": "10:20:00",
//         "shipped_date": "04/10/2026",
//         "Shipped_time": "08:30:00",
//         "dilivered_date": "07/10/2026",
//         "dilivered_time": "04:15:00",
//         "shippment_loc": "Chennai",
//         "transistion_loc": "Tambaram",
//         "transistion_date": "05/10/2026",
//         "transistion_time": "11:40:00",
//         "order_product": "Samsung Mobile",
//         "product_image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
//     },
//     {
//         "orderID": "103",
//         "orderLoc": "Theni",
//         "orderStatus": "out for delivery",
//         "orderPay": "online",
//         "orderPrice": "1999",
//         "orderName": "mani",
//         "orderContact": "9776295780",
//         "order_date": "03/10/2026",
//         "order_time": "09:45:00",
//         "shipped_date": "04/10/2026",
//         "Shipped_time": "10:00:00",
//         "dilivered_date": "06/10/2026",
//         "dilivered_time": "01:15:00",
//         "shippment_loc": "Madurai",
//         "transistion_loc": "Theni",
//         "transistion_date": "05/10/2026",
//         "transistion_time": "02:20:00",
//         "order_product": "Boat Headphones",
//         "product_image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
//     },
//     {
//         "orderID": "104",
//         "orderLoc": "Karur",
//         "orderStatus": "delivered",
//         "orderPay": "COD",
//         "orderPrice": "3499",
//         "orderName": "nandha",
//         "orderContact": "9364452957",
//         "order_date": "28/09/2026",
//         "order_time": "08:10:00",
//         "shipped_date": "29/09/2026",
//         "Shipped_time": "07:30:00",
//         "dilivered_date": "02/10/2026",
//         "dilivered_time": "06:45:00",
//         "shippment_loc": "Trichy",
//         "transistion_loc": "Karur",
//         "transistion_date": "01/10/2026",
//         "transistion_time": "09:55:00",
//         "order_product": "Smart Watch",
//         "product_image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
//     }
// ]
// app.get("/",(req,res)=>{
//     res.json(database)
// }
// )
// app.use(express.json());
// app.post("/contact",(req,res)=>{
//     console.log(req.body);
// })
// app.post('/add',(req,res)=>{
//     const newItem = userSchema.create(req.body)
//     res.json(newItem)
//     console.log(req.body)
// })

// app.get('/add',async(req, res)=>{
//     const Item = await userSchema.find()
//     res.send(Item)
// })



// // const movieList = mongoose.model("movieList", {name:String})

// mongoose.connect(process.env.MONGO_URL)
// .then(()=>{console.log("connect")})
// .catch(()=>{console.log('error')})

// // const User = mongoose.model("User", {
// //     name: String,
// //     email: String,
// //     pass: Number
// // })

// const userSchema = mongoose.model("userSchema",{
//     id:{
//         type:Number,
//     },
    
//     name: {
//         type:String, default:'name'
//     },
//     email: {type:String, lowercase:'email'},
//     pass:Number,
//     phone: String,
//     gender: String,
//     dob: String,
//     address: String,
//     city: String,
//     pincode: String
// })

// const file = mongoose.model("file", {
//     name: String,
//     pass:Number
// })
// app.post("/file", async(req, res) => {
//     const newItem = await file.create(req.body)
//     res.json(newItem)
//     console.log(req.body);
// })




// const check = mongoose.model("check",{
//     name:String,
//     id:Number,
//     date:String,
//     payment:String,
//     status:String
// })

// app.post("/order",async(req, res) => {
//     const newItem = await check.create(req.body)
//     res.json(newItem)
//     console.log(req.body)
// })


// // app.get('/order',async(req, res)=>{
// //     const Item = await check.find()
// //     res.send(Item)
// // })

// const Item = mongoose.model("Item",userSchema)

// app.post('/add',async(req, res)=>{
//     const newItem = await Item.create(req.body)
//     console.log(req.body)
// })

// app.get('/add/:id',async(req, res)=>{
//     const newItem = await Item.findOne({ id: req.params.id }) 
//     res.send(newItem)
// })

// app.post("/name", (req, res) => {
//     const newUser = User.create(req.body);
//     res.json(newUser);
//     console.log(req.body);

// })

// app.post("/email", (req, res) => {
//     const newUser = User.create(req.body);
//     res.json(newUser);
//     console.log(req.body);
    
// })
// app.post("/pass", (req, res) => {
//     const newUser = User.create(req.body);
//     res.json(newUser);
//     console.log(req.body);
    
// })


// const newfile = mongoose.model("newfile", {name:String})
// const express = require("express");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// const orders = [
//   {
//     id: "101",
//     placedOn: "12/08/2026",
//     status: "Active",
//     customer: "Arun Kumar",
//     contact: "9876543210",
//     destination: "Chennai",
//     estimatedDelivery: "15/08/2026",
//     paymentStatus: "Paid",

//     items: [
//       {
//         name: "iPhone 17 Pro",
//         price: 100000,
//         quantity: 1
//       }
//     ],

//     tracking: [
//       {
//         title: "Order Confirmed",
//         date: "12/08/2026",
//         description: "Order received and verified",
//         done: true
//       },
//       {
//         title: "Shipped from Salem",
//         date: "13/08/2026",
//         description: "Dispatched from shipping location",
//         done: true
//       },
//       {
//         title: "In Transit via Madurai",
//         date: "14/08/2026",
//         description: "Package is moving",
//         done: true
//       },
//       {
//         title: "Out for Delivery",
//         date: "15/08/2026",
//         description: "Courier assigned",
//         done: false
//       }
//     ]
//   },

//   {
//     id: "102",
//     placedOn: "10/08/2026",
//     status: "Active",
//     customer: "Karthik",
//     contact: "9876501234",
//     destination: "Coimbatore",
//     estimatedDelivery: "16/08/2026",
//     paymentStatus: "Paid",

//     items: [
//       {
//         name: "Samsung Galaxy S25",
//         price: 79999,
//         quantity: 1
//       }
//     ],

//     tracking: [
//       {
//         title: "Order Confirmed",
//         date: "10/08/2026",
//         description: "Order received",
//         done: true
//       },
//       {
//         title: "Shipped",
//         date: "11/08/2026",
//         description: "Product dispatched",
//         done: true
//       },
//       {
//         title: "In Transit",
//         date: "12/08/2026",
//         description: "Product moving",
//         done: true
//       },
//       {
//         title: "Out for Delivery",
//         date: "16/08/2026",
//         description: "Waiting for delivery",
//         done: false
//       }
//     ]
//   },

//   {
//     id: "103",
//     placedOn: "09/08/2026",
//     status: "Active",
//     customer: "Manoj",
//     contact: "9876512340",
//     destination: "Salem",
//     estimatedDelivery: "14/08/2026",
//     paymentStatus: "Pending",

//     items: [
//       {
//         name: "Dell Laptop",
//         price: 52000,
//         quantity: 1
//       }
//     ],

//     tracking: [
//       {
//         title: "Order Confirmed",
//         date: "09/08/2026",
//         description: "Order received",
//         done: true
//       },
//       {
//         title: "Shipped",
//         date: "10/08/2026",
//         description: "Product dispatched",
//         done: true
//       },
//       {
//         title: "In Transit",
//         date: "11/08/2026",
//         description: "Product moving",
//         done: false
//       },
//       {
//         title: "Out for Delivery",
//         date: "14/08/2026",
//         description: "Waiting for delivery",
//         done: false
//       }
//     ]
//   },

//   {
//     id: "104",
//     placedOn: "08/08/2026",
//     status: "Delivered",
//     customer: "Vijay",
//     contact: "9876523450",
//     destination: "Madurai",
//     estimatedDelivery: "12/08/2026",
//     paymentStatus: "Paid",

//     items: [
//       {
//         name: "Sony Headphones",
//         price: 8999,
//         quantity: 1
//       }
//     ],

//     tracking: [
//       {
//         title: "Order Confirmed",
//         date: "08/08/2026",
//         description: "Order received",
//         done: true
//       },
//       {
//         title: "Shipped",
//         date: "09/08/2026",
//         description: "Product dispatched",
//         done: true
//       },
//       {
//         title: "In Transit",
//         date: "10/08/2026",
//         description: "Reached destination",
//         done: true
//       },
//       {
//         title: "Delivered",
//         date: "12/08/2026",
//         description: "Order delivered successfully",
//         done: true
//       }
//     ]
//   }
// ];

// // Home API
// app.get("/", (req, res) => {
//   res.send("Order Tracking Backend Running Successfully");
// })

// // Get All Orders
// app.get("/api/orders", (req, res) => {
//   res.json(orders);
// })

// // Search Order By ID
// app.get("/api/orders/:id", (req, res) => {

//   const orderId = req.params.id;

//   const order = orders.find(
//     (item) => item.id === orderId
//   );

//   if (!order) {
//     return res.status(404).json({
//       message: "Order Not Found"
//     });
//   }

//   res.json(order);
// })
// const PORT = 8080;

// app.listen(PORT, () => {
//   console.log(
//     `Backend running `
//   );
// });
// const express = require('express')
// const cors = require('cors')
// const mongoose = require('mongoose')
// require('dotenv').config()

// const app = express()
// const PORT = process.env.PORT 

// app.use(cors())
// app.use(express.json())

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("DB connected"))
//   .catch((e) => console.log(e))

// const Productschema =new mongoose.Schema({
//   id:Number,
//   name:String,
//   price:Number,
//   status:String
// })

// const Product = mongoose.model("Product",Productschema)

// app.post('/addProduct',(req,res)=>{
//   const post=Product.create(req.body)
//   res.json(post)
// })
// app.get('/addProduct',async(req, res)=>{
//   const get=await Product.find()
//   res.send(get)
// })
// app.listen(PORT, () =>
//      console.log("Server running"))




const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const dns=require('dns')
dns.setServers(['8.8.8.8','1.1.1.1'])
require('dotenv').config()

const PORT =process.env.PORT
const app = express()
app.listen(PORT)
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("DB connected"))
.catch((e)=>console.log(e))

// const Productschema =new mongoose.Schema({
//   id:{type:Number,
//     unique:true
//   },
//   name:String,
//   price:Number,
//   status:String
// })

// const Product = mongoose.model("Product",Productschema)

// app.post('/addProduct',(req,res)=>{
//   const post=Product.create(req.body)
// })

// app.get('/addProduct',async(req, res)=>{
//   const prod=await Product.find()
//   res.send(prod)
// })

// app.get('/addProduct/:id',async(req, res)=>{
//   const prod=await Product.findOne({id:req.params.id})
//   res.send(prod)
// })

// app.put('/addProduct/:id',async(req, res)=>{
//   const prod=await Product.findOneAndUpdate(
//     {id:req.params.id},
//     req.body,
// {new:true})
//   res.send(prod)
// })

// app.delete('/addProduct/:id',async(req, res)=>{
//   const prod=await Product.findOneAndDelete(
//     {id:req.params.id}
// )
//   res.send(prod)
// })


const product_schema=new mongoose.Schema(
    {
        id:Number,
        name:String, 
        price:Number ,
        ratting:Number
    })
const products= mongoose.model("products" ,product_schema)
app.post("/product",(req,res)=>{
    const post = products.create(req.body);
    res.json(post);
})
app.get("/product", async(req,res)=>{
    const get = await products.find();
    res.send(get);
})
app.get("/product/:id", async(req,res)=>{
    const get =await products.findOne({id:req.params.id})
    res.send(get)
})
app.put("/product/:id",async(req,res)=>{
    const put =await products.findOneAndUpdate
    (
        {id:req.params.id},req.body,{new:true}
    )
    res.json(put)
})
app.delete("/product/:id",async(req,res)=>{
    const del = await products.findOneAndDelete({id:req.params.id})
    res.json(del)
})

