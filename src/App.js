import {Routes, Route} from 'react-router-dom';
import Home from './components/Home';
import Header from './components/Header';
import Profile from './components/Profile';
import NotFound from './components/NotFound';
import Appointment from './components/Appointment';
import './App.css';

const App = () =>{
  return (
    <>
    <Header />
     <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/doctor-profile/:id" element={<Profile/>} />
      <Route path="/book-appointment" element={<Appointment/>} />
      <Route path="/not-found" element={<NotFound/>} />
      <Route path='/*' element={<NotFound/>} />
    </Routes>
    </>
   
  );
}

export default App;
