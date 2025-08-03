import { Link } from "react-router-dom";
import './index.css'

const DoctorCard = (props) => {
  const { eachDoctor } = props;
  return (
    <Link to={`/doctor-profile/${eachDoctor.id}`} className="doctor-card">
      <img src={eachDoctor.profile_image} alt={eachDoctor.name} />
      <div>
        <h1>Name: {eachDoctor.name}</h1>
        <p>Specialization: {eachDoctor.specialization}</p>
        <p>Today Availability: {eachDoctor.availability}</p>
      </div>
    </Link>
  );
};
export default DoctorCard;
