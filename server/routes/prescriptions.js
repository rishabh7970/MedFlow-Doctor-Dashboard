const express = require('express');
const Prescription = require('../models/Prescription');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all prescriptions
router.get('/', auth, async (req, res) => {
  try {
    const { patient, status } = req.query;
    let query = {};

    if (patient) query.patient = patient;
    if (status) query.status = status;

    const prescriptions = await Prescription.find(query)
      .populate('patient', 'firstName lastName patientId')
      .populate('doctor', 'name specialization')
      .sort({ issuedDate: -1 });

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create prescription
router.post('/', auth, async (req, res) => {
  try {
    const prescription = new Prescription({
      ...req.body,
      doctor: req.user.userId
    });

    await prescription.save();
    
    const populatedPrescription = await Prescription.findById(prescription._id)
      .populate('patient', 'firstName lastName patientId')
      .populate('doctor', 'name specialization');

    res.status(201).json(populatedPrescription);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;