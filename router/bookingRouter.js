const express = require("express") 
const route = express.Router() 
const addNewBooking = require("../controller/bokkingController")

route.post("/", addNewBooking)

module.exports = route