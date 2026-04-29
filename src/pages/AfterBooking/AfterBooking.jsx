import { useEffect, useState } from "react";
import {
  Container,
  Card,
  Row,
  Col,
  Badge,
  Spinner,
  Button,
} from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import MyNavbar from "../../components/MyNavbar/MyNavbar";
import Footer from "../../components/Footer/Footer";
import { LuNotebookPen } from "react-icons/lu";
import { BsCalendarDateFill } from "react-icons/bs";
import { FaClock } from "react-icons/fa6";

const AfterBooking = () => {
  const [booking, setBooking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute(
      "data-client-key",
      import.meta.env.VITE_MIDTRANS_CLIENT_KEY,
    );
    script.async = true;

    document.body.appendChild(script);

    return () => document.body.removeChild(script);
  }, []);

  const getBookingSaya = async () => {
    try {
      const res = await axiosInstance.get("/booking/saya");
      const filtered = (res.data.data || []).filter(
        (item) => item.status !== "selesai" && item.status !== "ditolak",
      );
      setBooking(filtered);
    } catch (err) {
      console.log("ERROR BOOKING:", err?.response || err);
    }
  };

  useEffect(() => {
    const fetch = async () => {
      await getBookingSaya();
      setLoading(false);
    };
    fetch();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "menunggu":
        return <Badge bg="warning">Menunggu</Badge>;
      case "disetujui":
        return <Badge bg="success">Disetujui</Badge>;
      case "dibayar":
        return <Badge bg="primary">Dibayar</Badge>;
      case "ditolak":
        return <Badge bg="danger">Ditolak</Badge>;
      default:
        return <Badge bg="dark">Unknown</Badge>;
    }
  };

  const handleBayar = async (item) => {
    try {
      console.log("KIRIM KE API:", item);

      const res = await axiosInstance.post("/payment/booking-snap", {
        bookingId: item.id,
      });

      console.log("RESPONSE:", res.data);

      const snapToken = res.data.data.snapToken;

      if (!snapToken) {
        alert("Token Midtrans tidak ditemukan");
        return;
      }

      if (!window.snap) {
        alert("Snap belum siap, refresh halaman");
        return;
      }

      window.snap.pay(snapToken, {
        onSuccess: async (result) => {
          console.log("SUCCESS:", result);

          await axiosInstance.patch(`/booking/ubah/${item.id}/status`, {
            status: "dibayar",
          });

          alert("Pembayaran berhasil!");
          window.location.reload();
        },

        onPending: (result) => {
          console.log("PENDING:", result);
          alert("Menunggu pembayaran");
        },

        onError: (result) => {
          console.log("ERROR:", result);
          alert("Pembayaran gagal");
        },

        onClose: () => {
          console.log("Popup ditutup");
        },
      });
    } catch (err) {
      console.log("ERROR BAYAR:", err?.response || err);
      alert("Gagal memproses pembayaran");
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
            color: "#13471cff",
            fontSize: "32px",
          }}
        >
          <LuNotebookPen /> Bookingan Saya
        </h3>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="success" />
            <p className="mt-2 text-muted">Loading booking...</p>
          </div>
        ) : booking.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted">Tidak ada booking aktif saat ini</p>
          </div>
        ) : (
          <Row>
            {booking.map((item) => {
              const lap = item.lapangan;

              return (
                <Col md={4} key={item.id} className="mb-4">
                  <Card 
                    className="border-0 shadow-sm"
                    style={{ 
                      borderRadius: '15px', 
                      overflow: 'hidden',
                      transition: 'transform 0.3s ease',
                      border: '1px solid #eee'
                    }}
                  >
                    <img
                      src={lap?.url || "https://via.placeholder.com/400"}
                      alt="lapangan"
                      style={{ height: 160, objectFit: "cover" }}
                    />

                    <Card.Body>
                      <h5 className="fw-bold">{lap?.nama_lapangan}</h5>

                      <div className="text-muted small mb-1">
                        <BsCalendarDateFill className="me-2 text-success" />{" "}
                        {new Date(item.tanggal).toLocaleDateString("id-ID", {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </div>

                      <div className="text-muted small mb-2">
                        <FaClock className="me-2 text-success" /> {item.jam_mulai} - {item.jam_selesai}
                      </div>

                      <div className="mt-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="small text-muted">Status:</span>
                          {getStatusBadge(item.status)}
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="small text-muted">Total Bayar:</span>
                          <span className="fw-bold text-success">
                            Rp {Number(item.total_harga).toLocaleString("id-ID")}
                          </span>
                        </div>
                      </div>

                      {item.status === "disetujui" && (
                        <Button
                          variant="success"
                          className="w-100 mt-3 fw-bold rounded-pill"
                          onClick={() => handleBayar(item)}
                        >
                          Bayar Sekarang
                        </Button>
                      )}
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
