import React, { useState } from "react";
import { Container } from "react-bootstrap";
import CardLapangan from "../../components/CardLapangan/CardLapangan.jsx";
import "./LapanganUser.css";
import { MdStadium } from "react-icons/md";
import MyNavbar from "../../components/MyNavbar/MyNavbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";

const LapanganUser = () => {
  const [search, setSearch] = useState("");

  return (
    <>
      <MyNavbar />

      <div className="lapangan-page">
        <div className="lapangan-hero">
          <div className="hero-content">
            <MdStadium size={60} className="hero-icon mb-3" />
            <h2 className="fw-800">Temukan Lapangan Terbaik</h2>
            <p className="hero-subtitle">
              Pilih jadwal terbaik dan mulai booking lapangan favoritmu dengan
              mudah.
            </p>

            <div className="search-wrapper">
              <div className="search-box-custom">
                <input
                  type="text"
                  placeholder="Cari nama lapangan..."
                  className="search-input-field"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lapangan-list-section py-5">
          <Container>
            <CardLapangan search={search} />
          </Container>
        </div>
        
        <Footer />
      </div>
    </>
  );
};

export default LapanganUser;
