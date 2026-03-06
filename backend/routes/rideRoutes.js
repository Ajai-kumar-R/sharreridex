const express = require('express');
const router = express.Router();
const { postRide, getRides, joinRide, getMyRides, getRideById } = require('../controllers/rideController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getRides)
    .post(protect, postRide);

router.get('/my-rides', protect, getMyRides);

router.route('/:id')
    .get(protect, getRideById);

router.put('/:id/join', protect, joinRide);

module.exports = router;
