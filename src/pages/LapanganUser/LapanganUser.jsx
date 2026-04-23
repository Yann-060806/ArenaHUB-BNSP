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

      <Container fluid className="lapangan-page">
        <div className="lapangan-hero">
          <h2>
            <MdStadium size={50} /> Temukan Lapangan Terbaik
          </h2>

          <p>Booking lapangan futsal favoritmu dengan mudah dan cepat</p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Cari lapangan..."
              className="form-control"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <CardLapangan search={search} />
      </Container>

      <Footer />
    </>
  );
};

export default LapanganUser;
