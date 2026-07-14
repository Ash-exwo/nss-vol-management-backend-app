const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://aswathy:ashexhere22@ac-d01d9ty-shard-00-00.36nhatr.mongodb.net:27017,ac-d01d9ty-shard-00-01.36nhatr.mongodb.net:27017,ac-d01d9ty-shard-00-02.36nhatr.mongodb.net:27017/nssdb?ssl=true&replicaSet=atlas-sg5pws-shard-0&authSource=admin&appName=Cluster0")
    .then(() => {
        console.log("MongoDB Connected")
    })
    .catch((error) => {
        console.log(error)
    })

const Volunteer = mongoose.model("Volunteers", new mongoose.Schema(
    {
        volunteerId: Number,
        fullName: String,
        email: String,
        phone: String,
        dateOfBirth: String,
        gender: String,
        bloodGroup: String,
        department: String,
        yearOfStudy: Number,
        campName: String,
        hoursCompleted: Number,
        address: String,
        unitNumber: Number
    })
)

app.post("/add-volunteer", async (req, res) => {
    await Volunteer.create(req.body)
    res.json({ "status": "success" })
})

app.get("/view-volunteer", async (req, res) => {
    const volunteers = await Volunteer.find()
    res.send(volunteers)
})

app.listen(5001, () => {
    console.log("Server Started")
})