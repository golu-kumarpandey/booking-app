const {DataTypes} = require("sequelize")
const  {bookDb} = require("../utilities/bookDb") 

const User =  bookDb.define("User", {
   id: {
     type: DataTypes.INTEGER, 
     primaryKey: true, 
     autoIncrement: true,  
     allowNull:false
   }, 
   name:{ 
      type: DataTypes.STRING, 
      allowNull : false
   }, 
   email: {
    type: DataTypes.STRING,  
    allowNull : false
   }, 
   age:{ 
     type:DataTypes.INTEGER, 
     allowNull: false 
   }
},{
    tableName:"users", 
    timestamps: false
})

module.exports = User 
