require("dotenv").config()
const Redis = require("ioredis").default

const redis = new Redis(process.env.REDIS_URL)

redis.on("connect",()=>{
    console.log("Redis connected successfully...");
})

redis.on("error",()=>{
    console.log("An Error occured..."); 
})

module.exports = redis