import logo from './logo.svg';
import './App.css';
import Homepage from "./components/Homepage"

import "./style/landingpage.css"

import { useState } from 'react';
import { useEffect } from 'react';
import { AnimatePresence, motion } from "framer-motion";
import { Routes, Route, useLocation } from "react-router-dom";
import Desa from './components/dashboard/Desa'
import DesaDashboard from './components/dashboard/DesaDashboard';
import UserDashboard from './components/dashboard/UserDashboard';
import PengumumanDashboard from './components/dashboard/PengumumanDashboard';
import LoginAccount from './pages/LoginAccount';
import CreateAccount from './pages/CreateAccount';
import EditProfil from './pages/EditProfil';

function App() {
  const location = useLocation();
  const [setOverlayVisible] = useState(false);

  const navigateAnimation = (navigate, path) => {
    setOverlayVisible(true);
    setTimeout(() => {
      navigate(path);
      setOverlayVisible(false);
    }, 500);
  };
  //   const [apiMessage, setApiMessage] = useState("");

  // useEffect(() => {
  //   fetch("http://localhost:8080/api/hello")
  //     .then(res => res.text())
  //     .then(data => setApiMessage(data))
  //     .catch(err => console.error("API Error:", err));
  // }, []);


  return (
    <div>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Homepage navigateAnimation={navigateAnimation} /></PageWrapper>} />
          <Route path="/login" element={<PageWrapper><LoginAccount navigateAnimation={navigateAnimation} /></PageWrapper>} />
          <Route path="/register" element={<PageWrapper><CreateAccount navigateAnimation={navigateAnimation} /></PageWrapper>} />
          <Route path="/dashboard/desa" element={<PageWrapper><Desa navigateAnimation={navigateAnimation} /></PageWrapper>} />
          
           <Route path="/dashboard/desaDashboard/:id" element={<DesaDashboard navigateAnimation={navigateAnimation}  />} />
           <Route path="/dashboard/userDashboard/:email" element={<UserDashboard navigateAnimation={navigateAnimation} />} />
           <Route path="/dashboard/pengumuman" element={<PageWrapper><PengumumanDashboard navigateAnimation={navigateAnimation} /></PageWrapper>} />
           <Route path="/edit-profil" element={<PageWrapper><EditProfil navigateAnimation={navigateAnimation} /></PageWrapper>} />

        </Routes>
      </AnimatePresence>

    </div>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0 }}     // Halaman baru muncul
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 0 }}       // Halaman lama keluar
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{ position: "absolute", width: "100%", backgroundColor: "black" }}
    >
      {children}
    </motion.div>
  );
}

export default App;
