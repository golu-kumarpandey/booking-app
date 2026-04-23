const express = require('express')
const route = express.Router()  
const {addNewBus, getBokkingByBus} = require('../controller/busController')

route.post("/",addNewBus)
route.get("/:id/booking",getBokkingByBus)


module.exports = route 
