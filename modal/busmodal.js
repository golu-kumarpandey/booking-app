const {bookDb} = require("../utilities/bookDb")  
const {DataTypes} = require("sequelize")

const Bus = bookDb.define("Bus", {
    bus_id:{
        type:DataTypes.INTEGER, 
        primaryKey:true,  
        allowNull: false,  
        autoIncrement:true 
    },
    seats:{ 
        type:DataTypes.INTEGER,  
        allowNull:true
    }
},{
    tableName:"bus", 
    timestamps:false
}) 

module.exports = Bus 