//To create a Express Server

//7.import dotenv
require("dotenv").config()

// 1.import express
const express = require("express")

//import router
const router = require("./router")

// 5.import cors
const cors = require("cors")

//import mongodb connection file
require("./connection")

// 2.to create server
const BookStoreServer = express()

//6.tell server to use CORS
BookStoreServer.use(cors())

//8.parse data-middleware
BookStoreServer.use(express.json())   //convert json into js

//tell the server to use the router port
BookStoreServer.use(router)

BookStoreServer.use("/uploadImages",express.static("./imageUploads"))

// 3.Port
const PORT = 4000

// 4.tell server to listen
BookStoreServer.listen(PORT,()=>{
    console.log(`Bookstore Server started at PORT ${PORT} , and waiting for client request`)
})

//get method to see in browswer
BookStoreServer.get("/", (req,res)=>{
    res.status(200).send("BookStore Server Started and waiting for client Request")
})
