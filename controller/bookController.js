const books = require("../models/bookModel")
const stripe = require("stripe")
('sk_test_51T5fu9HjebJjqkYUMHGcT39i7CmKDii4h7frMIRsGHZpDqVggF9JTIOnZXlSP8XG51Idg9HxDdQgrugVGca9Vwb600QbuhSjN6')

//add books
exports.addBookController = async(req,res)=>{
    console.log(`Inside Add Book Contoller`)

    // console.log(req.body)
    // console.log(req.files)

    const { title, author, noOfPages, imageURL, price, discountPrice, abstract, publisher, language, isbn, category } = req.body
    console.log(title, author, noOfPages, imageURL, price, discountPrice, abstract, publisher, language, isbn, category)

    const uploadImages = req.files
    console.log(uploadImages)

    var uploadImg = []
    req.files.map(item => uploadImg.push(item.filename))
    console.log(uploadImg)

    const userMail = req.payload

    try{
        const existingBook = await books.findOne({title,userMail})
        console.log(existingBook)

        if(existingBook){
            res.status(401).json(`You have already added this book !!`)
        }else{
            const newBook = new books({
                
                title, author, noOfPages, imageURL, price, discountPrice, abstract, publisher, language, isbn, category,uploadImages:uploadImg,userMail
            })
            await newBook.save()
            res.status(200).json(newBook)
        }
    }catch(error){
        res.status(500).json(error)
    }

    res.status(200).json(`Add book request Received`)
}

//get home books
exports.getHomeBooksController = async(req,res)=>{
    console.log(`Inside Get Home Books Controller`)
    try{
        const homeBooks = await books.find().sort({_id :-1}).limit(4)
        res.status(200).json(homeBooks)
    }
    catch(error){
        res.status(500).json(error)
    }


}

//to display all the books
exports.displayBooksController = async(req,res)=>{
    console.log(`Display Book`)
    const searchKey = req.query.search
    console.log(req.query.search)
    try{
        const displayBooks = await books.find({title:{$regex: searchKey ,$options:"i"}})
        res.status(200).json(displayBooks)

    }catch(error){
        res.status(500).json(error)
    }
}

//for book status
exports.bookStatusController = async(req,res)=>{
    console.log(`Inside the Book status`)
    const userMail = req.payload //only login user an view book status ,so we are taking the email of login user
    try {
        const bookStatus = await books.find({userMail})
        res.status(200).json(bookStatus)
    } catch (error) {
        res.status(500).json(error)
    }
}

//to delete the added book status
exports.removeBookStatusController = async(req,res)=>{
    console.log(`Inside Remove user Added Book`)
    //to get the id of book use req.params
    console.log(req.params)
    const {id} = req.params

    try{
        const removeBook = await books.findByIdAndDelete({_id : id})
        res.status(200).json(`Book Deleted`)
    }catch(error){
        res.status(500).json(error)
    }
}

//get user brought book-purchase history
exports.purchaseHistoryController = async(req,res)=>{
    console.log(`Inside the purchase history`)
    const userMail = req.payload 
    try {
        const purchaseHistory = await books.find({boughtBy : userMail})
        res.status(200).json( purchaseHistory)
    } catch (error) {
        res.status(500).json(error)
    }
}

//View book
exports.viewBookController = async(req,res)=>{
    console.log(`Inside view book Controller`)
    const {id} = req.params
    try{
        const bookDetails = await books.findById({_id : id})
        res.status(200).json(bookDetails)
    }catch(error){
        res.status(500).json(error)
    }
}

//.........................Admin..............................

//approve book
exports.approveBookController = async(req,res)=>{
    console.log(`Inside Approve Book Controller`)

    const {id} = req.params

    try {
        const updateBook = await books.findByIdAndUpdate({_id : id},{status:"approved"},{new:true})
        res.status(200).json(updateBook)
        
    } catch (error) {
       res.status(500).json(error) 
    }
}


//payment-user side 
exports.makePaymentController = async (req,res)=>{
    console.log(`Inside Make Payment Controller`)

    const {_id ,title, author, noOfPages, imageURL, price, discountPrice, abstract, publisher, language, isbn, category,userMail} = req.body
    
    const email = req.payload
    console.log(email)

    try{
        const updateBookDetails = await books.findByIdAndUpdate({_id},{status:"sold" , boughtBy:email},{new:true})

        const line_items=[{
            price_data :{
                currency :"usd",
                product_data:{
                    name:title,
                    description:`${author} | ${publisher}`,

                    metadata:{
                        title, author, noOfPages, imageURL, price, discountPrice, abstract, publisher, language, isbn, category,userMail,status :"sold" ,boughtBy:email
                    }
                },
                unit_amount:Math.round (discountPrice*100)
            },
            quantity:1
        }]

        //stripe checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types:["card"],
            success_url : "http://localhost:5173/payment-success",
            cancel_url:"http://localhost:5173/payment-error",
            line_items,
            mode:"payment"
        });
        console.log("session" , session)
        res.status(200).json({checkoutSessionURL : session.url})

    }catch(error){
        res.status(500).json(error)
    }

}
