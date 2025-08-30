import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";  // ✅ Added BrowserRouter
import "./App.css";
import { ToastContainer } from "react-toastify";
import { AppContextProvider } from "./context/AppContext";

import Home from "./pages/Home";
import LandingPage from "./pages/UserLogin/LandingPage";
import ProfileUpdate from "./pages/ProfileUpdate";

function App() {
  return (
    <AppContextProvider>
      <BrowserRouter basename="/Portfolio">
        <ToastContainer />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/profileUpdate" element={<ProfileUpdate/>}/>
        </Routes>
      </BrowserRouter>
    </AppContextProvider>
  );
}

export default App;
