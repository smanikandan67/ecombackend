// const express = require("express");
// const cors = require('cors')
// const mongoose = require('mongoose')

// const dns = require('node:dns');
// const { title } = require("node:process");
// dns.setServers(['8.8.8.8', '1.1.1.1']);

// const app=express();
// app.use(cors())
// const Card = [
//   {
// id: 101,
// title: "Complete Assessment",
// details: { priority: "High", isCompleted: false }
// },
// {
// id: 103,
// title: "Complete projects",
// details: { priority: "High", isCompleted: true}
// }
// ];

// const mongoLink="mongodb+srv://manikandan:Mani2007@cluster0.fm5ykju.mongodb.net/"

// const mongodb =async()=>{
//   await mongoose.connect(mongoLink)
//   .then(()=> {console.log("mongo is connected")})
// }
// mongodb();
// const MovieSchema = new mongoose.Schema(
//   {
//     title: String,
//     year:Number
//   }
// )
// const Movie = mongoose.model("Movie",MovieSchema)
// app.get('/Add', async(req, res) => {
//   const movie= new Movie({
//   title:"mani",
//   year:2007

// })
// await movie.save()
// res.send("added success")
// })

// app.get('/get',async(req,res)=>{
//   const movie=await Movie.find();
//   res.send(movie)
// })
// app.listen(8080, ()=>{
//     console.log("sever started on port 8080")
// })
// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mangoose");
// const app = express();
// app.use(cors());

// const cart=[ 
// { id: 1, name: "Wireless Mouse", price: 300, inStock: true }, 
// { id: 2, name: "Keyboard", price: 800, inStock: false }, 
// { id: 3, name: "monitor", price: 2000, inStock: true}, 
// ]


// app.get("/", (req, res) => {
//   res.json(cart);
// });

// app.listen(8080, () => {
//   console.log("Server running on port 8080");
// });
 
// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors())
// const movies = [
//   { id: 101, title: "Inception", director: "Christopher Nolan", year: 2010 },
//   { id: 102, title: "The Matrix", director: "The Wachowskis", year: 1999 },
//   { id: 103, title: "Parasite", director: "Bong Joon-ho", year: 2019 }
// ]
// app.listen(5001, () => {
// console.log("Server running on port 5001")
// })
// app.get("/api/movies", (req, res) => {
//   const movieList = movies.map(movie => ({
//     id: movie.id,
//     title: movie.title
//   }))
//   res.json(movieList);
// })
// app.get("/api/movies/:id", (req, res) => {
//   const id = parseInt(req.params.id)
//   const movie = movies.find(m => m.id === id)
//   if (!movie) {
//     return res.status(404).json({ message: "Movie not found" })
//   }
//   res.json(movie)
// })


const express = require("express")
const cors = require("cors");
// require("dotenv").config()
const PORT = 1000;

const app = express();

app.listen(PORT);
app.use(cors())

app.get('/data',(req,res)=>{
    res.json( [
        {
            "orderID": "1234",
            "orderLoc": "kallakurichi",
            "orderStatus": "confirm",
            "orderPay": "COD",
            "orderPrice": "150",
            "orderName": "manikandan",
            "orderContact": "8903381417"
        },
        {
            "orderID": "2345",
            "orderLoc": "salem",
            "orderStatus": "process",
            "orderPay": "COD",
            "orderPrice": "200",
            "orderName": "naveen",
            "orderContact": "8839375692"
        },
        {
            "orderID": "3456",
            "orderLoc": "theni",
            "orderStatus": "out of delivery",
            "orderPay": "COD",
            "orderPrice": "299",
            "orderName": "theni",
            "orderContact": "7584936574"
        },
        {
            "orderID": "4567",
            "orderLoc": "theni",
            "orderStatus": "deliverd",
            "orderPay": "COD",
            "orderPrice": "299",
            "orderName": "theni",
            "orderContact": "7584936574"
        }
    
    ]
    )
})
app.use(express.json())
app.post('/movie',(req, res)=>{
    console.log(req.body);
})

app.listen(PORT,()=>{
  console.log("error start")
})

