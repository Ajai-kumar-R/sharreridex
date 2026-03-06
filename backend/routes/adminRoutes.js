const express = require('express');
const router = express.Router();
const { getUsers, getAllRides, getActiveRides, resolveEmergency, getPendingUsers, approveUser } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/users/pending', protect, admin, getPendingUsers);
router.put('/users/:id/approve', protect, admin, approveUser);
router.get('/users', protect, admin, getUsers);
router.get('/rides', protect, admin, getAllRides);
router.get('/rides/active', protect, admin, getActiveRides);
router.put('/rides/:id/resolve-emergency', protect, admin, resolveEmergency);

module.exports = router;
