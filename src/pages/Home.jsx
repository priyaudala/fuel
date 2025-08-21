// // src/pages/Home.jsx
// import React from "react";
// import Navbar from "../components/Navbar";
// import HeroSection from "../components/HeroSection";
// import Footer from "../components/Footer";

// const Home = () => {
//   return (
//     <div>
//       <Navbar />
//       <HeroSection />
//       <Footer />
//     </div>
//   );
// };

// export default Home;


import React from "react";
import HeroSection from "../components/HeroSection";
import ServiceCards from "../components/ServiceCards";
import FuelCardSection from "../components/FuelCardSection";
import FuelInfoSection from "../components/FuelInfoSection";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <ServiceCards />
      <FuelCardSection />
      <FuelInfoSection />
    </div>
  );
};

export default Home;

