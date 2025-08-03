import { Link } from 'react-router-dom';
import './index.css';

const Header = () => {
  return (
    <header className="header">
      <img src="/getAppointment.jpg" alt="Appointment" className="header-image" />
      <h1 className="header-title">Get Appointment</h1>
    </header>
  );
};

export default Header;
