const {createClient}=require('redis')

const redisClient=createClient({
    username:process.env.REDIS_USERNAME,
    password:process.env.REDIS_PASSWORD,
    socket:{
        host:process.env.REDIS_HOST,
        port:process.env.REDIS_PORT
    }
})

async function connectRedis(){
   try{
      await redisClient.connect()
      console.log("🟢🟢 Redis Connected Successfully")
   }
   catch(error){
    console.log(`🔴🔴 Error in Connecting Redis-> ${error}`);
   }
}

module.exports={redisClient,connectRedis}