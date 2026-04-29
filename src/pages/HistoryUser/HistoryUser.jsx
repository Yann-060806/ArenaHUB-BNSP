import React, { useEffect, useState } from "react";
import { Container, Card, Row, Col, Badge, Spinner } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import MyNavbar from "../../components/MyNavbar/MyNavbar";
import Footer from "../../components/Footer/Footer";
import "./HistoryAdmin.css";
import { BsCalendarDateFill } from "react-icons/bs";
import { FaClock } from "react-icons/fa6";
import { FaHistory } from "react-icons/fa";

const HistoryUser = () => {
  const [history, setHistory] = useState([]);
  const [lapangan, setLapangan] = useState([]);
  const [loading, setLoading] = useState(true);

  const getHistory = async () => {
    try {
      const res = await axiosInstance.get("/booking/saya");

      const filtered = (res.data.data || []).filter((item) =>
        ["selesai", "ditolak"].includes(item.status),
      );

      setHistory(filtered);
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
      await Promise.all([getHistory(), getLapangan()]);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getLapanganById = (id) => {
    return lapangan.find((l) => l.id === id);
  };

  const getStatusBadge = (status) => {
    if (status === "selesai") return <Badge bg="success">Selesai</Badge>;
    if (status === "ditolak") return <Badge bg="danger">Ditolak</Badge>;
    return <Badge bg="secondary">{status}</Badge>;
  };

  return (
    <div className="d-flex flex-column" style={{ minHeight: "100vh" }}>
      <MyNavbar />

      <div style={{ flex: 1 }} className="pb-5">
        <Container className="mt-4">
          <h3
            className="text-center mb-4 fw-bold"
            style={{
              fontFamily: "monserat",
              color: "#13471cff",
              fontSize: "32px",
            }}
          >
            <FaHistory /> History Booking Saya
          </h3>

          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="success" />
              <p className="mt-2 text-muted">Loading history...</p>
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">Belum ada history booking</p>
            </div>
          ) : (
            <Row>
              {history.map((item) => {
                const lap = getLapanganById(item.lapanganId);

                return (
                  <Col md={4} key={item.id} className="mb-4">
                    <Card
                      className="border-0 shadow-sm"
                      style={{
                        borderRadius: "15px",
                        overflow: "hidden",
                        backgroundColor: "#ffffff",
                        border: "1px solid #eee",
                      }}
                    >
                      <div className="gambar-wrapper">
                        <img
                          src={lap?.url}
                          alt="lapangan"
                          style={{
                            height: "160px",
                            width: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </div>

                      <Card.Body>
                        <h5 className="fw-bold">{lap?.nama_lapangan || "-"}</h5>

                        <div className="info-item text-muted small mb-1">
                          <BsCalendarDateFill className="me-2 text-success" />
                          <span>
                            {new Date(item.tanggal).toLocaleDateString(
                              "id-ID",
                              {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              }
                            )}
                          </span>
                        </div>

                        <div className="info-item text-muted small mb-2">
                          <FaClock className="me-2 text-success" />
                          <span>
                            {item.jam_mulai} - {item.jam_selesai}
                          </span>
                        </div>

                        <div className="mt-3">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <span className="small text-muted">Status:</span>
                            {getStatusBadge(item.status)}
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="small text-muted">
                              Total Bayar:
                            </span>
                            <span className="fw-bold text-success">
                              Rp{" "}
                              {Number(item.total_harga).toLocaleString("id-ID")}
                            </span>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          )}
        </Container>
      </div>

      <Footer />
    </div>
  );
};

export default HistoryUser;
