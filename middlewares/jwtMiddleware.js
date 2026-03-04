const jwt = require("jsonwebtoken")

const jwtMiddleware = ((req,res,next)=>{ //create a  router-middleware
    console.log(`Inside JWT Middleware`)
    const token = req.headers.authorization.split(" ")[1]  //to verify token for that first get the token
    console.log("Token :",token)

    try{
        const jwtResponse = jwt.verify(token,process.env.jwtSecretKey)  //verify the token
        console.log("JWT RESPONSE :",jwtResponse)

        req.payload = jwtResponse.userMail
        req.role = jwtResponse.role
        next()

    }catch(error){
        res.status(401).json(`Invalid Token :`,error)
    }
    
})

module.exports =jwtMiddleware