const { Server } = require('socket.io');

let io;

module.exports = {
    init: (server) => {
        io = new Server(server, {
            cors: {
                origin: "*",
                methods: ["GET", "POST"]
            }
        });

        io.on('connection', (socket) => {
            console.log('Client connected:', socket.id);

            socket.on('join_ride', (rideId) => {
                socket.join(rideId);
                console.log(`User joined ride room: ${rideId}`);
            });

            socket.on('location_update', (data) => {
                // data should contain { rideId, lat, lng }
                io.to(data.rideId).emit('receive_location', data);
            });

            socket.on('sos_alert', (data) => {
                // Emitting alert to everyone including admin panel (which joins admin_room)
                io.emit('admin_alert', { type: 'SOS', ...data });
                io.to(data.rideId).emit('sos_triggered', data);
            });

            socket.on('unusual_stop', (data) => {
                io.emit('admin_alert', { type: 'STOP_WARNING', ...data });
                io.to(data.rideId).emit('stop_warning_triggered', data);
            });

            socket.on('disconnect', () => {
                console.log('Client disconnected:', socket.id);
            });
        });

        return io;
    },
    getIo: () => {
        if (!io) {
            throw new Error('Socket.io not initialized');
        }
        return io;
    }
};
