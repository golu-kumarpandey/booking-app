const { request } = require("express")
const User = require("../modal/usermodal")  
const Booking  = require("../modal/bookingModal")

const addUser = async (request,response) => {
     try{
        const userDetails = request.body
        await User.create(userDetails) 
        response.status(201).send("user created successfully") 
     }catch(err){
        response.status(401).send("user creation erro",err.message)        
     }
}

const getBookingUser = async (request, response) => {
      try{
        const {id} = request.params 
        const detail = await Booking.findAll()  
        response.status(200).send(detail) 
      }catch(err){ 
        response.status(401).send("not found",err.message)
      }
}






module.exports = {
     addUser, getBookingUser
}