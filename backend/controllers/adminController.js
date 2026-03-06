const User = require('../models/User');
const Ride = require('../models/Ride');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all rides
// @route   GET /api/admin/rides
// @access  Private/Admin
const getAllRides = async (req, res) => {
    try {
        const rides = await Ride.find({}).populate('driverId passengerId', 'name email phone');
        res.json(rides);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get active rides (in-progress)
// @route   GET /api/admin/rides/active
// @access  Private/Admin
const getActiveRides = async (req, res) => {
    try {
        const rides = await Ride.find({ rideStatus: 'in-progress' }).populate('driverId passengerId', 'name phone');
        res.json(rides);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark SOS ride resolved
// @route   PUT /api/admin/rides/:id/resolve-emergency
// @access  Private/Admin
const resolveEmergency = async (req, res) => {
    try {
        const ride = await Ride.findById(req.params.id);
        if (!ride) return res.status(404).json({ message: 'Ride not found' });

        ride.sosStatus = false;
        ride.unusualStopWarning = false;
        ride.rideStatus = 'completed';
        await ride.save();

        res.json({ message: 'Emergency marked as resolved', ride });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all pending users
// @route   GET /api/admin/users/pending
// @access  Private/Admin
const getPendingUsers = async (req, res) => {
    try {
        const users = await User.find({ isApproved: false }).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve a pending user
// @route   PUT /api/admin/users/:id/approve
// @access  Private/Admin
const approveUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.isApproved = true;
        await user.save();
        res.json({ message: 'User approved successfully', user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getUsers, getAllRides, getActiveRides, resolveEmergency, getPendingUsers, approveUser };
