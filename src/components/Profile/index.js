import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./index.css";

const Profile = () => {
  const [doctor, setDoctor] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/doctors/${id}`);
        console.log(response.data);
        setDoctor(response.data);
      } catch (error) {
        console.error("Failed to fetch doctor:", error);
      }
    };
    fetchDoctor();
  }, [id]);
  const onClickAppointment = () => {
    navigate(`/book-appointment`);
  };

  return (
    <div className="doctor-profile-card">
      <div className="doctor-header-card">
        <div className="doctor-image-container">
          <img
            src={doctor.profile_image}
            alt="Doctor Profile"
            className="doctor-image"
          />
          <p>{doctor.specialization}</p>
          <p>{doctor.experience} years</p>
        </div>
        <div className="doctor-details">
          <h1>{doctor.name}</h1>
          <p>{doctor.qualification}</p>
        </div>
      </div>
      <p className="doctor-bio">{doctor.bio}</p>

      
      <div className="doctor-consultation">
        <p>
          <strong>Consultation Fee:</strong> ₹{doctor.consultation_fee}
        </p>
        <p>
          <strong>Available Days:</strong> {doctor.available_days}
        </p>

        <p>
          <strong>Timings:</strong> {doctor.timings}
        </p>
      </div>
      
      <div className="doctor-info">
        <p>
          <strong>Location:</strong> {doctor.location}
        </p>

        <p>
          <strong>Email:</strong> {doctor.email}
        </p>
        <p>
          <strong>Phone:</strong> {doctor.phone}
        </p>
      </div>
      
      <div className="doctor-availability">
        <p>
          <strong>Availability:</strong> {doctor.availability}
        </p>
        <div className="book-appointment-container">
          <button
          className="book-appointment-button"
          onClick={onClickAppointment}
        >
          Book Appointment
        </button>

        </div>
        
      </div>
    </div>
  );
};

export default Profile;
