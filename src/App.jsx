
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/FooterSection";
import Home from "./pages/Home";

import Login from "./pages/Login";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";
import OrderFuel from "./pages/OrderFuel";
import Subscription from "./pages/Subscription";
import Company from "./pages/Company";
import TyreCheck from "./components/TyreCheck";
import Products from "./pages/Products";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<Login />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/tyre-check" element={<TyreCheck />} />
        <Route path="/order-fuel" element={<OrderFuel />} />
        <Route path="/products" element={<Products/>} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/company" element={<Company />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;


