const Bus  = require("../modal/busmodal") 
const addNewBus = async (request,response) => {
        try{
            const bussDetail = request.body 
            await Bus.create(bussDetail) 
            response.status(201).send("added new buss")
            
        }catch(err){
            response.status(401).send(err.message)
        }
}
const getBokkingByBus = async (request,response) => {
     try{
        const {id} = request.params  
        const getBooking = await Booking.findAll({
            where: {"bus_id":id}
        })
        response.status(200).send("get all bus Id") 
        
     }catch(err){
        response.status(401).send("user not found")
        
     }
}

module.exports  = { 
    addNewBus,getBokkingByBus
}