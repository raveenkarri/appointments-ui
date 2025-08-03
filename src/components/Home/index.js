
import { useState, useEffect } from "react";
import axios from "axios";
import DoctorCard from "../DoctorCard";
import './index.css'

const Home = () => {
  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get("http://localhost:8080/doctors");

        console.log(response.data);
        setDoctors(response.data);
      } catch (error) {
        console.error("Failed to fetch doctors:", error);
      }
    };
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Welcome to Get Appointment,</h1>
        <h1>Book Your Appointment in Just a Few Clicks</h1>
        <input
          type="search"
          className="search-input"
          placeholder="Search by Doctor Name or Specialization"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <ul className="doctors-list">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} eachDoctor={doctor} />
        ))}
      </ul>
    </div>
  );
};
export default Home;
