const {Sequelize} = require("sequelize") 

const bookDb =  new Sequelize("mydb", "root","golu",{
    host: "localhost", 
    dialect:"mysql"
})

const bookConnection = async () => {
    try{ 

        await bookDb.sync() 
        console.log("data base connected")  

    } catch(err){ 
        console.log("data base connection", err.message)
    }
}

module.exports = {
    bookDb, bookConnection
}

