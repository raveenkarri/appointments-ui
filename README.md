# 🩺 Doctor Appointment Booking Web App

This is a fullstack web application that allows patients to browse available doctors, view their details, and book appointments based on availability.

---

## Tools & Libraries Used

### **Frontend**
- **React.js** – For building user interfaces
- **React Router DOM** – For client-side routing
- **CSS / Tailwind CSS** – For styling (mention what you used)
- **Axios / Fetch API** – For HTTP requests

### **Backend**
- **Node.js** – JavaScript runtime for the server
- **Express.js** – Lightweight web framework
- **MongoDB / SQLite / PostgreSQL** – Database (mention your choice)
- **Mongoose / Sequelize** – ORM (if used)
- **CORS** – Cross-origin resource sharing
- **dotenv** – For environment variable configuration

---

## 📅 Features

- View list of doctors with name, specialization, experience, and fees
- Book an appointment by selecting date/time
- Form validation and confirmation message on success
- REST API integration between frontend and backend
- Mobile-responsive design

---

## 🧩 Challenges Faced and Solutions



### 1. **Responsive UI Design**
- **Challenge:** Components looked inconsistent at different screen sizes
- **Solution:** Used media queries to create a responsive layout that works well on mobile and desktop

### 2. **Connecting Frontend to Backend**
- **Challenge:** CORS errors issue during deployment
- **Solution:** Configured CORS headers properly and ensured correct domain/port communication in development and production

---

## 🌱 Improvements with More Time

- Doctor login and appointment management dashboard
- Email/SMS reminders for booked appointments
- Calendar view for appointments
- Payment gateway integration for consultation fee
- Filtering/searching doctors by location/specialization
- Admin panel to manage doctors and appointments

---

## 📂 Folder Structure

```bash
root/
├── client/              # React frontend
├── server/              # Node/Express backend
├── README.md
└── package.json
