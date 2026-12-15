import { useState } from 'react';
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Gallery from './Components/Gallery';
import Footer from './Components/Footer';
import Contact from './Components/Contact';
import Shop from './Components/Shop';

import A2CowGhee from './Components/A2CowGhee';
import CookingMediumGhee from './Components/CookingMediumGhee';
import PoojaGhee from './Components/PoojaGhee';
import BuffaloBilonaGhee from './Components/BuffaloBilonaGhee';
import DesiGhee from './Components/DesiGhee';
import GheeDiya from './Components/GheeDiya';
import GirCowGhee from './Components/GirCowGhee';
import GheeWick from './Components/GheeWick';
import OrganicCowGhee from './Components/OrganicCowGhee';

import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/a2CowGhee" element={<A2CowGhee />} />
      <Route path="/cookingMediumGhee" element={<CookingMediumGhee />} />
      <Route path="/poojaGhee" element={<PoojaGhee />} />
      <Route path="/bilonaGhee" element={<BuffaloBilonaGhee />} />
      <Route path="/desiGhee" element={<DesiGhee />} />
      <Route path="/gheeDiya" element={<GheeDiya />} />
      <Route path="/girCowGhee" element={<GirCowGhee />} />
      <Route path="/gheeWick" element={<GheeWick />} />
      <Route path="/organicCowGhee" element={<OrganicCowGhee />} />
    
    </Routes>
    <Footer />
    </>
  )
}

export default App;
