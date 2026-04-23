const express = require("express")
const app = express() 
const  {bookConnection} = require("./utilities/bookDb")
const  userRouter =  require("./router/userRouter")
const  busRouter = require("./router/busRouter")
const  bookingRouter =  require("./router/bookingRouter")

app.use(express.json())
app.use("/user", userRouter)
app.use("/bus", busRouter)
app.use("/booking", bookingRouter)
require('./modal')

const serverInilization = async () => { 
     try{ 
        await bookConnection()
        app.listen(4000, () => {
            console.log("booking system completed")
        })
     }catch(err){ 
        console.log("server initiliztion error")
     }
}

serverInilization()