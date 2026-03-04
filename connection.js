//To connect mongoDB

const mongoose = require("mongoose")

const connectionString = process.env.MONGODBCONNECTIONSTRING

mongoose.connect(connectionString).then(res =>{
    console.log(`MongoDB Conneted Successfully`)
}).catch(err =>{
    console.log(`MongoDB Connection Failed Due to :${err}`)
})