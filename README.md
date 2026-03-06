# Campus RideShare System

A web-based ride sharing platform designed for college campuses.  
Students can post rides, find available rides, and track rides while administrators monitor ride activity for safety.

---

## Features

### User Features
- User Registration
- User Login
- Post a Ride
- Find Available Rides
- View My Rides
- Ride Tracking

### Admin Features
- Admin Dashboard
- Monitor all users
- Monitor ride activities
- Ensure campus ride safety

---

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Nodemon

### Tools
- Git
- GitHub
- Visual Studio Code
- Postman

---

## Project Structure

```
campus-rideshare
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── config
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   └── App.jsx
│   ├── public
│   └── package.json
│
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/Ajai-kumar-R/sharreridex.git
```

Go to project folder

```bash
cd campus-rideshare
```

---

## Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```
http://localhost:5001
```

---

## Run Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Database

MongoDB is used to store:

- User information
- Ride details
- Ride tracking data

---

## Authentication

- JWT based authentication
- Role based access (User / Admin)

---

## Future Improvements

- Mobile application
- Real-time GPS tracking
- Payment integration
- Emergency SOS feature

---

## Author

**Ajai Kumar R**

LinkedIn:  
https://www.linkedin.com/in/ajai-kumar-r-b1956b327

---

## License

This project is created for academic and learning purposes.
