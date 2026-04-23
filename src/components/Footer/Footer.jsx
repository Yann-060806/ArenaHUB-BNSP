import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFutbol, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer mt-auto">
      <Container>
        <Row className="footer-top">
          <Col md={4} className="footer-brand">
            <h5 className="brand">
              <FaFutbol /> ArenaHub
            </h5>
            <p>
              Platform booking lapangan futsal yang cepat, mudah, dan tanpa
              ribet.
            </p>
          </Col>

          <Col md={4} className="footer-menu">
            <h6>Menu</h6>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/booking">Booking</Link>
            <Link to="/lapangan">Lapangan</Link>
          </Col>

          <Col md={4} className="footer-contact">
            <h6>Kontak</h6>
            <div className="socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/628123456789"
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </Col>
        </Row>

        <hr />

        <div className="footer-bottom">
          © {new Date().getFullYear()} <span>ArenaHub</span>. All rights
          reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
