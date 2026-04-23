import React from "react";
import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./CtaLanding.css";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="cta-section">
      <Container className="text-center">
        <h2 className="cta-title">Siap Main Futsal Hari Ini?</h2>

        <p className="cta-subtitle">
          Jangan tunggu lama. Booking lapangan favoritmu sekarang juga!
        </p>

        <div className="cta-buttons">
          <Button className="cta-primary" onClick={() => navigate("/login")}>
            Mulai Booking
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default CTA;
