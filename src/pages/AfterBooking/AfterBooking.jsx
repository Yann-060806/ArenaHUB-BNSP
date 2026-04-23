import React, { useEffect, useState } from "react";
import { Container, Card, Row, Col, Badge, Spinner } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import MyNavbar from "../../components/MyNavbar/MyNavbar";
import Footer from "../../components/Footer/Footer";
import "./AfterBooking.css";
import { LuNotebookPen } from "react-icons/lu";
import { BsCalendarDateFill } from "react-icons/bs";
import { FaClock } from "react-icons/fa6";

const AfterBooking = () => {
  const [booking, setBooking] = useState([]);
  const [lapangan, setLapangan] = useState([]);
  const [loading, setLoading] = useState(true);

  const getBookingSaya = async () => {
    try {
      const res = await axiosInstance.get("/booking/saya");

      const filtered = res.data.data.filter(
        (item) => item.status === "menunggu" || item.status === "disetujui",
      );

      setBooking(filtered);
    } catch (err) {
      console.log(err.response);
    }
  };

  const getLapangan = async () => {
    try {
      const res = await axiosInstance.get("/lapangan");
      setLapangan(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([getBookingSaya(), getLapangan()]);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getLapanganById = (id) => {
    return lapangan.find((l) => l.id === id);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "menunggu":
        return <Badge bg="warning">Menunggu</Badge>;
      case "disetujui":
        return <Badge bg="success">Disetujui</Badge>;
      case "ditolak":
        return <Badge bg="danger">Ditolak</Badge>;
      case "selesai":
        return <Badge bg="secondary">Selesai</Badge>;
      default:
        return <Badge bg="dark">Unknown</Badge>;
    }
  };

  return (
    <>
      <MyNavbar />

      <Container className="mt-4 mb-5">
        <h3
          className="text-center mb-4 fw-bold"
          style={{
            fontFamily: "monserat",
            fontWeight: "bold",
            color: "#13471cff",
            fontSize: "40px",
          }}
        >
          <LuNotebookPen /> Bookingan Saya
        </h3>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
            <p>Loading booking...</p>
          </div>
        ) : booking.length === 0 ? (
          <p className="text-center">Tidak ada booking aktif</p>
        ) : (
          <Row>
            {booking.map((item) => {
              const lap = getLapanganById(item.lapanganId);

              return (
                <Col md={4} key={item.id} className="mb-4">
                  <Card className="booking-card shadow-sm border-0 mt-4">
                    <div className="gambar-wrapper">
                      <img
                        src={lap?.url}
                        alt="lapangan"
                        className="gambar-lapangan"
                      />
                    </div>

                    <Card.Body>
                      <h5 className="fw-bold">{lap?.nama_lapangan || "-"}</h5>
                      <div className="info-item text-muted mb-1">
                        <BsCalendarDateFill className="icon" />
                        <span>
                          {new Date(item.tanggal).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="info-item mb-2">
                        <FaClock className="icon" />
                        <span>
                          {item.jam_mulai} - {item.jam_selesai}
                        </span>
                      </div>

                      <div className="mt-2">
                        Status: {getStatusBadge(item.status)}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        )}
      </Container>

      <Footer />
    </>
  );
};

export default AfterBooking;
