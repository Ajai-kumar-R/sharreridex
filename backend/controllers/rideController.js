const Ride = require('../models/Ride');

// @desc    Create a new ride
// @route   POST /api/rides
// @access  Private
const postRide = async (req, res) => {
    try {
        const { pickupLocation, destination, dateTime, availableSeats } = req.body;

        const ride = await Ride.create({
            driverId: req.user._id,
            pickupLocation,
            destination,
            dateTime,
            availableSeats,
            rideStatus: 'open'
        });

        res.status(201).json(ride);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all open rides
// @route   GET /api/rides
// @access  Private
const getRides = async (req, res) => {
    try {
        const rides = await Ride.find({ rideStatus: 'open' }).populate('driverId', 'name phone');
        res.json(rides);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Join a ride as passenger
// @route   PUT /api/rides/:id/join
// @access  Private
const joinRide = async (req, res) => {
    try {
        const ride = await Ride.findById(req.params.id);

        if (!ride) {
            return res.status(404).json({ message: 'Ride not found' });
        }

        if (ride.rideStatus !== 'open') {
            return res.status(400).json({ message: 'Ride is not open for joining' });
        }

        if (ride.driverId.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: 'Driver cannot join their own ride' });
        }

        ride.passengerId = req.user._id;
        ride.rideStatus = 'in-progress';

        const updatedRide = await ride.save();

        try {
            const socketModule = require('../socket');
            socketModule.getIo().emit('admin_alert', {
                type: 'RIDE_BOOKED',
                name: req.user.name,
                location: { lat: ride.pickupLocation.lat || 0, lng: ride.pickupLocation.lng || 0 },
                rideId: ride._id,
                message: `Booked a ride to ${ride.destination.address}`,
                timestamp: new Date()
            });
        } catch (err) {
            console.error('Socket emit error:', err);
        }

        res.json(updatedRide);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user's rides
// @route   GET /api/rides/my-rides
// @access  Private
const getMyRides = async (req, res) => {
    try {
        const rides = await Ride.find({
            $or: [{ driverId: req.user._id }, { passengerId: req.user._id }]
        }).populate('driverId passengerId', 'name phone');
        res.json(rides);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get ride details by ID
// @route   GET /api/rides/:id
// @access  Private
const getRideById = async (req, res) => {
    try {
        const ride = await Ride.findById(req.params.id).populate('driverId passengerId', 'name phone');
        if (!ride) return res.status(404).json({ message: 'Ride not found' });
        res.json(ride);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { postRide, getRides, joinRide, getMyRides, getRideById };
