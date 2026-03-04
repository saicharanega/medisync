const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const doctorRoutes = require("./routes/doctorRoutes")

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/doctors", doctorRoutes)
mongoose.connect("mongodb://127.0.0.1:27017/medisync")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))

app.get("/", (req,res)=>{
  res.send("MediSync API Running")
})

app.listen(4000, ()=>{
  console.log("Server running on port 4000")
})