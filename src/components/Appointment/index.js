import { useState} from 'react';
import {useNavigate} from 'react-router-dom';
import './index.css';

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    datetime: '',
  });
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
   
  };

  return (
    <div className="appointment-container">
      <img src="/bookAppointment.jpg" alt="Appointment Icon" className="appointment-image" />
      
      {!submitted ? (
        <form className="appointment-form" onSubmit={handleSubmit}>
          <h2>Book an Appointment</h2>

          <label htmlFor="name">Patient Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <label htmlFor="datetime">Date & Time:</label>
          <input
            type="datetime-local"
            id="datetime"
            name="datetime"
            required
            value={formData.datetime}
            onChange={handleChange}
          />

          <button type="submit">Submit</button>
          </form>
      ) : (
        <div className="confirmation-message">
          <h2>Appointment Confirmed!</h2>
          <p>
            Thank you, <strong>{formData.name}</strong>.<br />
            Your appointment has been booked for <strong>{new Date(formData.datetime).toLocaleString()}</strong>.<br />
            A confirmation has been sent to <strong>{formData.email}</strong>.
          </p>
          <button onClick={() => setSubmitted(false)}>Book Another Appointment</button>
          <button onClick={() => navigate('/')}>Go to Home</button>
        </div>
      )}
    </div>
  );
};

export default Appointment;
