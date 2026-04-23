const  {DataTypes} = require("sequelize") 
const {bookDb} = require("../utilities/bookDb") 

const Booking = bookDb.define("Booking", {
     id:{
         type:DataTypes.INTEGER, 
         primaryKey:true,  
         allowNull : false, 
         autoIncrement:true
     }, 
     seats_number: { 
        type: DataTypes.INTEGER,  
        allowNull : false 
     }, 
     user_id:{
        type : DataTypes.INTEGER, 
        allowNull: false, 
     }, 
     bus_id:{
        type: DataTypes.INTEGER, 
        allowNull:false 
     }
     
},{
    tableName:"booking", 
    timestamps: false
})

module.exports = Booking