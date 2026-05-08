const dotenv = require('dotenv')
dotenv.config()
const productRoutes = require('./route/product.route')


const express = require('express')
const app = express()
app.use(express.json())

const cors = require(`cors`)
app.use(cors())
app.use("/products" , productRoutes)

const connectToDB = require ('./config/db')
const { connectRedis } = require('./cache/redis')
const { connectKafka } = require('./config/kafka')

PORT = process.env.PORT

const startServer = async()=>{
    try {
        console.log("Connecting DB...")
        await connectToDB()
        console.log("Connecting Redis...")
        await connectRedis()
        console.log("Connecting Kafka...")
        await connectKafka()
        console.log("Starting Server...")
        app.listen(PORT,"0.0.0.0",()=>{
            console.log(`Product server is running on ${PORT}`)
        })

    } catch (error) {
        console.log("Server failed to start", error)
    }
}


startServer()