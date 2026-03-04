const users = require("../models/userModal")
var jwt = require('jsonwebtoken'); //import the jsonwebtoken

exports.registerController = async (req, res) => {   //step1
    console.log(`Inside Register Controller`)
    // console.log(req.body)

    const { username, email, password } = req.body  // step2 destructure the data from req.body
    console.log(username, email, password)
    // res.status(200).send("Register Request Recieved")

    // register controller
    try {  //step 3
        
        //check the user is already exists
        const existingUser = await users.findOne({ email: email })
        console.log(existingUser)
        if (existingUser) {
            res.status(401).json(`User already exists,Please Login`)
        } else {
            const newUser = new users({
                username: username,
                email,
                password
            })
            await newUser.save()
            res.status(200).json(newUser)  //connect to the frontend 
        }

    } catch (error) {
        res.status(500).json(error) //connect to the frontend 
    }
}

//login controller

exports.loginController = async (req, res) => {
    console.log(`Inside login Controller`)

    const { email, password } = req.body
    console.log(email, password)

    try {
        const existingUser = await users.findOne({ email }) //checking with email for login
        console.log(existingUser)
        if (existingUser) {
            if (existingUser.password == password) {  //check with email that the password are equal for not
                console.log(`Login Success`)

                //Token Generation
                const token = jwt.sign({userMail:existingUser.email , role:existingUser.role}, process.env.jwtSecretKey)
                console.log(token)
                res.status(200).json({existingUser,token})

            } else {
                res.status(401).json(`Invalid Password`)
            }
        } else {
            res.status(401).json("User Not Found...!! Please Register")
        }
    } catch (error) {
        res.status(500).json(error)
    }
}

// update User profile
exports.updateUserProfileContoller = async (req,res) =>{
    console.log(`Inside Update user profile controller`)

    const {username , password , bio , profileImage } = req.body //destructuring from  frontend
    
    const userMail = req.payload //checking with email
    const profileImg = req.file ? req.file.filename : profileImage // to update the profileImage case
    console.log(username , password , bio , profileImage , userMail)

    try{
        const updateUser = await users.findOneAndUpdate({email : userMail},{username , password , profileImg , bio},{new:true}) //updating data are giving
        await updateUser.save()
        res.status(200).json(updateUser)
    }catch(error){ 
        res.status(500).json(error)
    } 
}

//admin profile update
exports.updateAdminProfileContoller = async (req,res) =>{
    console.log(`Inside Update user profile controller`)

    const {username , password , profileImage } = req.body //destructuring from  frontend
    
    const userMail = req.payload //checking with email
    const profileImg = req.file ? req.file.filename : profileImage // to update the profileImage case
    console.log(username , password , profileImage , userMail)

    try{
        const updateAdmin = await users.findOneAndUpdate({email : userMail},{username , password , profileImg},{new:true}) //updating data are giving
        // await updateAdmin.save()
        res.status(200).json(updateAdmin)
    }catch(error){ 
        res.status(500).json(error)
    } 
}

//get all user-admin
exports.getAllUserController = async(req,res) =>{
    console.log(`Inside get all user controller`)
    const userMail = req.payload
    try{
        const allUsers = await users.find({email : {$ne : userMail}})
        res.status(200).json(allUsers)
    }catch(error){
        res.status(500).json(error)
    }
}

//google login
exports.googleLoginController = async(req,res)=>{
    console.log(`Inside the google Login Contoller`)
    const{username,password,email,profileImg} = req.body
    console.log(username,password,email,profileImg)
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            const token = jwt.sign({userMail: existingUser.email ,role: existingUser.role},process.env.jwtSecretKey)
            console.log(token)
            res.status(200).json({user:existingUser,token})
        }else{
            const newUser = new users({
                username,
                email,
                password,
                profileImg
            })
            await newUser.save()

            const token=jwt.sign({userMail:newUser.email , role: newUser},process.env.jwtSecretKey)
            console.log(token)
            res.status(200).json({user: newUser,token})
        }

    }catch(error){
        res.status(500).json(error)
    }
}