const Booking = require("../modal/bookingModal")

const addNewBooking = async (request, response) => {
     try{
        const bookDetails = request.body  
        await Booking.create(bookDetails) 
        response.status(201).send("book details created")
     }catch(error){
        response.status(401).send(error.message)
     }
}


module.exports =  addNewBooking
    

