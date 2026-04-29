import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { FaMapMarkerAlt, FaClock, FaCalendarAlt } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import "./BookingUser.css";
import Swal from "sweetalert2";
import MyNavbar from "../../components/MyNavbar/MyNavbar";
import Footer from "../../components/Footer/Footer";
import axiosInstance from "../../utils/axiosInstance";

const BookingUser = () => {
  const navigate = useNavigate();
  const { lapanganId } = useParams();

  const userId = localStorage.getItem("userId"); // 🔥 WAJIB ADA

  const [lapangan, setLapangan] = useState(null);
  const [tanggal, setTanggal] = useState("");
  const [jamMulai, setJamMulai] = useState("");
  const [jamSelesai, setJamSelesai] = useState("");
  const [totalHarga, setTotalHarga] = useState(0);

  const [serverErrors, setServerErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!lapanganId) return;

    const getDetailLapangan = async () => {
      try {
        const res = await axiosInstance.get(`/lapangan/cari/${lapanganId}`);
        setLapangan(res.data?.data || null);
      } catch (err) {
        console.log(err);
      }
    };

    getDetailLapangan();
  }, [lapanganId]);

  useEffect(() => {
    if (jamMulai && jamSelesai && lapangan) {
      const mulai = Number(jamMulai.split(":")[0]);
      const selesai = Number(jamSelesai.split(":")[0]);

      if (selesai > mulai) {
        const durasi = selesai - mulai;
        setTotalHarga(durasi * lapangan.harga);
      } else {
        setTotalHarga(0);
      }
    }
  }, [jamMulai, jamSelesai, lapangan]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setServerErrors({});
    setLoading(true);

    try {
      await axiosInstance.post("/booking/tambah", {
        userId: Number(userId),
        lapanganId: Number(lapanganId),
        tanggal,
        jam_mulai: jamMulai,
        jam_selesai: jamSelesai,
        total_harga: totalHarga,
        status: "menunggu",
      });

      Swal.fire({
        icon: "success",
        title: "Booking Berhasil",
        text: "Pesanan Anda sedang diproses",
        confirmButtonColor: "#198754",
      });

      navigate("/booking/saya");
    } catch (error) {
      const errorData = error.response?.data;
      const errorsArray = errorData?.data || errorData?.errors;

      if (Array.isArray(errorsArray)) {
        const formattedErrors = {};
        errorsArray.forEach((err) => {
          formattedErrors[err.field] = err.message;
        });
        setServerErrors(formattedErrors);
      } else {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: errorData?.message || "Terjadi kesalahan saat booking",
          confirmButtonColor: "#198754",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const getError = (field) => serverErrors[field];

  if (!lapangan) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <Container className="mt-4 mb-5" fluid>
      <MyNavbar />

      <div className="booking-hero mb-4 mt-3">
        <h2>Booking Lapangan</h2>
        <p>Pilih jadwal terbaik untuk bermain futsal</p>
      </div>

      <Row>
        <Col md={5}>
          <Card className="booking-card">
            <Card.Img src={lapangan.url} className="booking-img" />

            <Card.Body>
              <h4>{lapangan.nama_lapangan}</h4>

              <p className="text-muted">
                <FaMapMarkerAlt /> {lapangan.kecamatan}, {lapangan.kota}
              </p>

              <h5 className="text-success">
                Rp {lapangan.harga.toLocaleString("id-ID")} / jam
              </h5>
            </Card.Body>
          </Card>
        </Col>

        <Col md={7}>
          <Card className="booking-form p-4 mb-4">
            <h4 className="mb-3">Detail Booking</h4>

            <Form onSubmit={handleBooking}>
              <Form.Group className="mb-3">
                <Form.Label>
                  <FaCalendarAlt /> Tanggal
                </Form.Label>
                <Form.Control
                  type="date"
                  value={tanggal}
                  isInvalid={!!getError("tanggal")}
                  onChange={(e) => {
                    setTanggal(e.target.value);
                    setServerErrors((prev) => ({ ...prev, tanggal: null }));
                  }}
                />
                <Form.Control.Feedback type="invalid">
                  {getError("tanggal")}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>
                  <FaClock /> Jam Mulai
                </Form.Label>
                <Form.Select
                  value={jamMulai}
                  isInvalid={!!getError("jam_mulai")}
                  onChange={(e) => {
                    setJamMulai(e.target.value);
                    setServerErrors((prev) => ({ ...prev, jam_mulai: null }));
                  }}
                >
                  <option value="" hidden>-- Pilih Jam Mulai --</option>
                  <option>01:00</option>
                  <option>02:00</option>
                  <option>03:00</option>
                  <option>04:00</option>
                  <option>05:00</option>
                  <option>06:00</option>
                  <option>07:00</option>
                  <option>08:00</option>
                  <option>09:00</option>
                  <option>10:00</option>
                  <option>11:00</option>
                  <option>12:00</option>
                  <option>13:00</option>
                  <option>14:00</option>
                  <option>15:00</option>
                  <option>16:00</option>
                  <option>17:00</option>
                  <option>18:00</option>
                  <option>19:00</option>
                  <option>20:00</option>
                  <option>21:00</option>
                  <option>22:00</option>
                  <option>23:00</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {getError("jam_mulai")}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>
                  <FaClock /> Jam Selesai
                </Form.Label>
                <Form.Select
                  value={jamSelesai}
                  isInvalid={!!getError("jam_selesai")}
                  onChange={(e) => {
                    setJamSelesai(e.target.value);
                    setServerErrors((prev) => ({ ...prev, jam_selesai: null }));
                  }}
                >
                  <option value="" hidden>-- Pilih Jam Selesai --</option>
                  <option>02:00</option>
                  <option>03:00</option>
                  <option>04:00</option>
                  <option>05:00</option>
                  <option>06:00</option>
                  <option>07:00</option>
                  <option>08:00</option>
                  <option>09:00</option>
                  <option>10:00</option>
                  <option>11:00</option>
                  <option>12:00</option>
                  <option>13:00</option>
                  <option>14:00</option>
                  <option>15:00</option>
                  <option>16:00</option>
                  <option>17:00</option>
                  <option>18:00</option>
                  <option>19:00</option>
                  <option>20:00</option>
                  <option>21:00</option>
                  <option>22:00</option>
                  <option>23:00</option>
                  <option>00:00</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {getError("jam_selesai")}
                </Form.Control.Feedback>
              </Form.Group>

              <div className="total-box mb-3">
                <span>Total Harga</span>
                <h5>Rp {totalHarga.toLocaleString("id-ID")}</h5>
              </div>

              <div className="d-flex gap-2">
                <Button
                  variant="outline-secondary"
                  className="w-50"
                  onClick={() => navigate(-1)}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="btn-booking w-50"
                  disabled={loading}
                >
                  {loading ? "Memproses..." : "Konfirmasi Booking"}
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>

      <Footer />
    </Container>
  );
};

export default BookingUser;
