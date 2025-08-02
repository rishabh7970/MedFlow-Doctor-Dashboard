const express = require('express');
const LabResult = require('../models/LabResult');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all lab results
router.get('/', auth, async (req, res) => {
  try {
    const { patient, status } = req.query;
    let query = {};

    if (patient) query.patient = patient;
    if (status) query.status = status;

    const labResults = await LabResult.find(query)
      .populate('patient', 'firstName lastName patientId')
      .populate('doctor', 'name specialization')
      .sort({ testDate: -1 });

    res.json(labResults);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create lab result
router.post('/', auth, async (req, res) => {
  try {
    const labResult = new LabResult({
      ...req.body,
      doctor: req.user.userId
    });

    await labResult.save();
    
    const populatedLabResult = await LabResult.findById(labResult._id)
      .populate('patient', 'firstName lastName patientId')
      .populate('doctor', 'name specialization');

    res.status(201).json(populatedLabResult);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;