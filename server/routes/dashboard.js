const express = require('express');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const LabResult = require('../models/LabResult');
const auth = require('../middleware/auth');

const router = express.Router();

// Get dashboard statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    const [
      totalPatients,
      todayAppointments,
      pendingLabResults,
      activePrescriptions
    ] = await Promise.all([
      Patient.countDocuments({ isActive: true }),
      Appointment.countDocuments({
        appointmentDate: { $gte: startOfDay, $lte: endOfDay }
      }),
      LabResult.countDocuments({ status: 'pending' }),
      Prescription.countDocuments({ status: 'active' })
    ]);

    const recentAppointments = await Appointment.find({
      appointmentDate: { $gte: startOfDay, $lte: endOfDay }
    })
      .populate('patient', 'firstName lastName patientId')
      .populate('doctor', 'name')
      .sort({ startTime: 1 })
      .limit(5);

    res.json({
      totalPatients,
      todayAppointments,
      pendingLabResults,
      activePrescriptions,
      recentAppointments
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;