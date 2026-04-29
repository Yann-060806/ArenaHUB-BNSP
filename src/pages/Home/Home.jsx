import React from "react";
import MyNavbar from "../../components/MyNavbar/MyNavbar";
import HeroHome from "../../components/HeroHome/HeroHome";
import Footer from "../../components/Footer/Footer";
import CardLapangan from "../../components/CardLapangan/CardLapangan";
import "./Home.css";

const Home = () => {
  return (
    <div>
      <MyNavbar />

      <HeroHome />

      <div id="lapangan-section" className="lapangan-section">
        <div className="text-center mb-3">
          <h2 className="lapangan-title">Lapangan Terdekat</h2>
          <p className="lapangan-subtitle">
            Pilih lapangan terbaik dan mulai booking sekarang
          </p>
        </div>

        <CardLapangan limit={4} />
      </div>

      <Footer />
    </div>
  );
};

export default Home;
