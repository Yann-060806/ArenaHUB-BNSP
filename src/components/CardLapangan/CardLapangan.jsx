import React, { useEffect, useState } from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";
import "./CardLapangan.css";

const CardLapangan = ({ search = "", limit }) => {
  const [lapangan, setLapangan] = useState([]);
  const navigate = useNavigate();

  const getLapangan = async () => {
    try {
      const res = await axiosInstance.get("/lapangan");
      setLapangan(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getLapangan();
  }, []);

  const filteredLapangan = lapangan.filter((lap) =>
    lap.nama_lapangan.toLowerCase().includes(search.toLowerCase()),
  );

  const dataTampil = limit
    ? filteredLapangan.slice(0, limit)
    : filteredLapangan;

  return (
    <Row className="mt-4">
      {dataTampil.length > 0 ? (
        dataTampil.map((lap) => (
          <Col md={3} sm={6} key={lap.id} className="mb-4">
            <Card className="lapangan-card h-100">
              <Card.Img variant="top" src={lap.url} className="lapangan-img" />

              <Card.Body className="d-flex flex-column">
                <Card.Title>{lap.nama_lapangan}</Card.Title>

                <Card.Text className="text-muted mb-2">
                  <FaLocationDot /> {lap.lokasi}
                </Card.Text>

                <Card.Text className="harga">
                  Rp{lap.harga.toLocaleString("id-ID")}/jam
                </Card.Text>

                <Button
                  variant="success"
                  className="mt-auto"
                  onClick={() => navigate(`/booking/${lap.id}`)}
                >
                  Booking Sekarang
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))
      ) : (
        <p className="text-center mt-5">Lapangan tidak ditemukan </p>
      )}
    </Row>
  );
};

export default CardLapangan;
