import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./Testimoni.css";
import hulk from "../../assets/hulk.jpg";
import maung from "../../assets/maung.jpg";
import rian from "../../assets/rian.jpg";

const dataTestimoni = [
  {
    img: hulk,
    nama: " Hulk",
    komentar: "Booking di ArenaHub super cepat dan gampang!",
    rating: 5,
  },
  {
    img: maung,
    nama: "Maung",
    komentar: "Harga transparan, gak ada tipu-tipu ",
    rating: 4,
  },
  {
    img: rian,
    nama: "Rian",
    komentar: "Lapangannya bagus-bagus, dan nyaman untuk dipakainya",
    rating: 5,
  },
];

const Testimoni = () => {
  return (
    <div className="testimoni-section">
      <Container>
        <h2 className=" testi text-center mb-4">Apa Kata Mereka?</h2>

        <Row>
          {dataTestimoni.map((item, index) => (
            <Col md={4} key={index}>
              <Card className="testimoni-card h-100">
                <Card.Body>
                  <div className="avatar">
                    {item.img ? (
                      <img src={item.img} alt={item.nama} />
                    ) : (
                      item.nama?.charAt(0)
                    )}
                  </div>
                  <h5 className="mt-3">{item.nama}</h5>

                  <p className="komentar">"{item.komentar}"</p>

                  <div className="rating">{"⭐".repeat(item.rating)}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Testimoni;
