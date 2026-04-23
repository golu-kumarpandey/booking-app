const express = require("express") 
const route =  express.Router() 
const {addUser,getBookingUser} = require("../controller/userController")

route.post("/",addUser)
route.get("/:id/booking",getBookingUser)


module.exports = route