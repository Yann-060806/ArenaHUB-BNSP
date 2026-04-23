import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Hero.css";
import heroImg from "../../assets/hero.png";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero-section">
      <Container>
        <Row className="align-items-center justify-content-between gy-4">
          <Col md={6} className="hero-text">
            <h1 className="hero-title">
              Booking Lapangan Futsal Jadi Lebih Mudah
            </h1>

            <p className="hero-subtitle">
              Pesan lapangan favoritmu kapan saja dan di mana saja dengan
              ArenaHub. Cepat, praktis, dan tanpa ribet.
            </p>

            <div className="hero-buttons">
              <Button
                className="hero-btn-secondary"
                size="lg"
                variant="outline-light"
                onClick={() => navigate("/login")}
              >
                Lihat Lapangan
              </Button>
            </div>
          </Col>

          <Col md={6} className="text-center">
            <img src={heroImg} alt="futsal" className="hero-image" />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
