const express = require("express")
const { registerController,loginController, updateUserProfileContoller, updateAdminProfileContoller, getAllUserController, googleLoginController } = require("./controller/userControler")
const jwtMiddleware = require("./middlewares/jwtMiddleware")
const { addBookController, getHomeBooksController, displayBooksController, bookStatusController, removeBookStatusController, purchaseHistoryController, viewBookController, approveBookController, makePaymentController } = require("./controller/bookController")
const multerConfig = require("./middlewares/imageMulterMiddleware")
const adminjwtMiddleware = require("./middlewares/AdminJWTMiddleware")
const router = express.Router()

//register
router.post("/register",registerController)

//login
router.post("/login",loginController)

// google-login
router.post("/google-login",googleLoginController)

//add Book
router.post("/add-book", jwtMiddleware,multerConfig.array("uploadImages",3) , addBookController)

//get home books
router.get("/home-books",getHomeBooksController)

//display all books
router.get("/all-books",jwtMiddleware,displayBooksController)

//for book status
router.get("/book-status",jwtMiddleware,bookStatusController)

//to delete the book status
router.delete("/remove-book/:id",jwtMiddleware,removeBookStatusController)

//get user brought book-purchase history
router.get("/purchase-history",jwtMiddleware,purchaseHistoryController)

//View book
router.get("/view-book/:id",jwtMiddleware,viewBookController)


//update user profile
router.put("/update-profile",jwtMiddleware,multerConfig.single("profileImage"),updateUserProfileContoller)

//..............................Admin...............................

//all books -admin
router.get("/admin-allbooks",adminjwtMiddleware,displayBooksController)

//update Book Status
router.put("/admin-updatebook/:id",adminjwtMiddleware,approveBookController)

//update Admin Profile
router.put("/admin-updateprofile",adminjwtMiddleware,multerConfig.single("profileImage"),updateAdminProfileContoller)

//get all user-admin
router.get("/admin-allusers",adminjwtMiddleware,getAllUserController)

//payment
router.post("/make-payment" , jwtMiddleware , makePaymentController)


module.exports = router    //to connect with index.js so ,go to index.js
