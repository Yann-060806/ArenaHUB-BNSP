import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./About.css";
import { IoFlash } from "react-icons/io5";
import { FaList } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa";
import { BsCalendar2DateFill } from "react-icons/bs";

const About = () => {
  return (
    <div className="about-section">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="mb-4 mb-md-0 text-center">
            <img
              src="https://images.unsplash.com/photo-1574629810360-7efbbe195018"
              alt="futsal"
              className="about-image"
            />
          </Col>

          <Col md={6}>
            <h2 className="about-title">Tentang ArenaHub</h2>

            <p className="about-text">
              ArenaHub adalah platform booking lapangan futsal yang membantu
              kamu menemukan dan memesan lapangan dengan mudah, cepat, dan
              praktis.
            </p>

            <p className="about-text">
              Dengan ArenaHub, kamu tidak perlu lagi repot mencari lapangan
              secara manual. Semua informasi tersedia dalam satu aplikasi.
            </p>

            <ul className="about-list">
              <li>
                <IoFlash /> Booking cepat & mudah
              </li>
              <li>
                <FaList /> Banyak pilihan lapangan
              </li>
              <li>
                <FaMoneyBillWave /> Harga transparan
              </li>
              <li>
                <BsCalendar2DateFill /> Jadwal real-time
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
