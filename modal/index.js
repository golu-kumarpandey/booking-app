const Users = require("./usermodal") 
const Booking = require("./bookingModal")  
const Bus = require("./busmodal")


Users.hasMany(Booking, {
    foreignKey : "user_id",
})

Booking.belongsTo(Users, {
     foreignKey: "user_id"
})

Bus.hasMany(Booking,{
    foreignKey : "bus_id" 
})

Booking.belongsTo(Bus,{
    foreignKey: "bus_id"
})

