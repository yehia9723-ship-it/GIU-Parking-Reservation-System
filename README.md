# GIU Parking Reservation System

**Course:** Electronic Business Development (BINF 503) · Winter 2026  
**Instructor:** Dr. Nourhan Hamdi  
**Teaching Assistants:** Mr. Nour Gaser, Mr. Omar Alaa, Ms. Mariam Khalid, Mr. Younes Zied, Mr. Mahmoud Hani

## 1. Team

| Name | Student ID | Tutorial group | GitHub username |
|---|---|---|---|
| Yehia Hossam | 16007348 | T3 | Yehia9723-ship-it |

## 2. The idea

GIU Parking Reservation System is a web application designed for GIU students and staff to find and reserve available parking spaces on campus. Users can view parking spaces, choose a date and time, make reservations, and cancel their bookings. Administrators can manage parking spaces and oversee reservations. The system aims to reduce the difficulty of finding parking and organize parking availability on campus.

## 3. Features

### 3.1 The full product

- User registration and login.
- Student and administrator accounts.
- View available parking spaces.
- Search and filter parking spaces by location and availability.
- Reserve a parking space for a selected date and time.
- View personal reservations.
- Cancel existing reservations.
- Prevent overlapping reservations for the same parking space.
- Administrators can add, edit, and delete parking spaces.
- Administrators can view and manage all reservations.
- Display reservation status.

### 3.2 The use cases we will build

| # | Use case | What the user does | What they see | What is stored |
|---|---|---|---|---|
| 1 | Registration and login | Registers with name, email and password; logs in with email and password | Their dashboard with their name in the header | A User, with the password hashed |
| 2 | Add parking spaces | Administrator enters a parking space number and location and adds it | Confirmation that the parking space was added | A ParkingSpace with its number, location and status |
| 3 | Manage parking spaces | Administrator edits or deletes an existing parking space | Updated parking space information or confirmation of deletion | Updated or deleted ParkingSpace data |
| 4 | Make a reservation | Student selects an available parking space, date, start time and end time | Reservation confirmation and booking details | A Reservation linked to the User and ParkingSpace |
| 5 | Cancel a reservation | Student selects one of their active reservations and cancels it | Updated reservation status showing it is cancelled | Updated Reservation status |
| 6 | Manage reservations | Administrator views reservations and approves or rejects booking requests | Updated reservation details and status | Updated Reservation status |

## 4. Who owns what

| Member | Use case |
|---|---|
| Yehia Hossam | 1. Registration and login |
| Yehia Hossam | 2. Add parking spaces |
| Yehia Hossam | 3. Manage parking spaces |
| Yehia Hossam | 4. Make a reservation |
| Yehia Hossam | 5. Cancel a reservation |
| Yehia Hossam | 6. Manage reservations |

## 5. Data model

### User

```js
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // stored hashed, never as plain text
  role: { type: String, enum: ["student", "admin"], default: "student" },
});
```

### ParkingSpace

```js
const parkingSpaceSchema = new mongoose.Schema({
  spaceNumber: { type: String, required: true, unique: true },
  location: { type: String, required: true },
  status: { type: String, enum: ["active", "inactive"], default: "active" },
});
```

### Reservation

```js
const reservationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  parkingSpace: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSpace", required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected", "cancelled"],
    default: "pending"
  },
});
```

## 6. Run it locally

### Back end

```bash
cd backend
npm install
# create backend/.env from backend/.env.example (see the table below)
npm start
```

The API runs on http://localhost:3000.

| Variable in `.env` | What it is |
|---|---|
| `MONGODB_URI` | The connection string of your MongoDB Atlas database |
| `JWT_SECRET` | Any long random text, used to sign login tokens |

Everyone who registers is a student. To make an administrator, register the account in the app, then run this in `backend/`, then log out and log in again:

```bash
npm run make-admin -- admin@example.com
```

### Front end

```bash
cd frontend
npm install
npm run dev
```

The app runs on http://localhost:5173.
