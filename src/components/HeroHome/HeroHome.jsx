import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import "./HeroHome.css";
import axiosInstance from "../../utils/axiosInstance";
import { IoMdFootball } from "react-icons/io";
import { LiaStarSolid } from "react-icons/lia";
import heroHome from "../../assets/heroHome.jpeg";
import { useNavigate } from "react-router-dom";

const HeroHome = () => {
  const [lapangan, setLapangan] = useState([]);
  const navigate = useNavigate();

  const getLapangan = async () => {
    try {
      const result = await axiosInstance.get("/lapangan");
      setLapangan(result.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    getLapangan();
  }, []);

  const totLapangan = lapangan.length;

  return (
    <section className="hero-home">
      <Container>
        <Row className="align-items-center">
          <Col md={7}>
            <h2 className="hero-home-title">
              Selamat Datang di <span className="highlight">ArenaHub</span>
            </h2>

            <p className="hero-home-subtitle">
              Temukan dan booking lapangan futsal favoritmu dengan cepat dan
              mudah.
            </p>

            <div className="hero-stats mb-4">
              <span>
                <IoMdFootball size={20} className="text-success" /> {totLapangan} + Lapangan
              </span>
              <span>
                <LiaStarSolid size={20} className="text-warning" /> Rating 4.9
              </span>
            </div>

            <Button 
              variant="success" 
              size="lg" 
              className="rounded-pill px-5 py-3 shadow-lg fw-bold"
              onClick={() => navigate("/lapangan")}
            >
              Mulai Booking Sekarang
            </Button>
          </Col>

          <Col md={5} className="text-center mt-4 mt-md-0">
            <img src={heroHome} alt="Futsal" className="hero-image" />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroHome;
