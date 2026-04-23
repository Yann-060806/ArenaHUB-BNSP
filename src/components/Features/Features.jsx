import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaBolt,
  FaFutbol,
  FaMoneyBillWave,
  FaCalendarCheck,
  FaMapMarkerAlt,
  FaShieldAlt,
} from "react-icons/fa";

import "./Features.css";

const Features = () => {
  const data = [
    {
      icon: <FaBolt />,
      title: "Booking Cepat",
      desc: "Pesan lapangan hanya dalam hitungan detik.",
    },
    {
      icon: <FaFutbol />,
      title: "Banyak Lapangan",
      desc: "Indoor & outdoor dengan kualitas terbaik.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Harga Transparan",
      desc: "Tidak ada biaya tersembunyi.",
    },
    {
      icon: <FaCalendarCheck />,
      title: "Real-Time Booking",
      desc: "Jadwal selalu update otomatis.",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Lokasi Terdekat",
      desc: "Temukan lapangan di sekitarmu.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Aman & Terpercaya",
      desc: "Sistem booking aman dan stabil.",
    },
  ];

  return (
    <section className="features-section">
      <Container>
        <h2 className="section-title">Fitur ArenaHub</h2>
        <p className="section-subtitle">
          Semua yang kamu butuhkan dalam satu platform
        </p>

        <Row className="mt-5 g-4">
          {data.map((item, i) => (
            <Col md={4} sm={6} key={i}>
              <Card className="modern-card">
                <div className="icon-wrapper">{item.icon}</div>
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Features;
