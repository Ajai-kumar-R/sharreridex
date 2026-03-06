const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
    driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    passengerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    pickupLocation: {
        address: String,
        lat: Number,
        lng: Number
    },
    destination: {
        address: String,
        lat: Number,
        lng: Number
    },
    dateTime: { type: Date, required: true },
    availableSeats: { type: Number, required: true, default: 1 },
    rideStatus: {
        type: String,
        enum: ['open', 'in-progress', 'completed', 'cancelled', 'emergency'],
        default: 'open'
    },
    liveLocation: {
        lat: Number,
        lng: Number
    },
    sosStatus: { type: Boolean, default: false },
    unusualStopWarning: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Ride', rideSchema);
