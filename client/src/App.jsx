import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Signup from "./Signup";
import Login from "./login";
import Home from "./Home";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Profile from "./Profile";
import Appointment from "./Appointment";
import Services from "./Services";


function App() {
  const [count, setCount] = useState(0);

  return (
<AuthProvider>
    <Router>
    <Navbar />
        <Routes>

          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/navbar" element={<Footer />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/Appointment" element={<Appointment/>} />
          <Route path="/Services" element={<Services/>} />
 

        </Routes>
<Footer />
    </Router>
    </AuthProvider>
   
  );
}

export default App;
