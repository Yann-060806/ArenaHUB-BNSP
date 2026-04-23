import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFutbol, FaInstagram, FaWhatsapp } from "react-icons/fa";
import "./FooterLanding.css";

const FooterLanding = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-4">
          <Col md={4}>
            <h5 className="brand">⚽ ArenaHub</h5>
            <p className="desc">
              Platform booking lapangan futsal modern, cepat, dan mudah.
            </p>
          </Col>

          <Col md={4}>
            <h6 className="title">Menu</h6>
            <ul className="footer-menu">
              <li>
                <a href="#about">Tentang</a>
              </li>
              <li>
                <a href="#features">Fitur</a>
              </li>
              <li>
                <a href="#testimoni">Testimoni</a>
              </li>
            </ul>
          </Col>

          <Col md={4}>
            <h6 className="title">Kontak</h6>
            <div className="socials">
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#">
                <FaWhatsapp />
              </a>
              <a href="#">
                <FaFutbol />
              </a>
            </div>
          </Col>
        </Row>

        <hr />

        <p className="text-center text-muted small copyright">
          © {new Date().getFullYear()} ArenaHub. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default FooterLanding;
