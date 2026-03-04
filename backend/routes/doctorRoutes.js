const express = require("express")
const router = express.Router()
const Doctor = require("../models/Doctor")

// Get doctors
router.get("/", async (req, res) => {
  const doctors = await Doctor.find()
  res.json(doctors)
})

// Add doctor
router.post("/", async (req, res) => {
  const doctor = new Doctor(req.body)
  await doctor.save()
  res.json(doctor)
})

module.exports = router