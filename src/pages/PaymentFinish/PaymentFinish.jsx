import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Container, Button, Card, Spinner } from "react-bootstrap";
import { FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";
import axiosInstance from "../../utils/axiosInstance";
import MyNavbar from "../../components/MyNavbar/MyNavbar";
import Footer from "../../components/Footer/Footer";
import "./PaymentFinish.css";

const PaymentFinish = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("Memproses status pembayaran...");

  const orderId = searchParams.get("order_id");
  const transactionStatus = searchParams.get("transaction_status");

  useEffect(() => {
    const updateStatus = async () => {
      if (!orderId) {
        setStatus("error");
        setMessage("Data transaksi tidak ditemukan.");
        return;
      }

      const isSuccess = transactionStatus === "settlement" || transactionStatus === "capture";
      const isPending = transactionStatus === "pending";

      if (isSuccess) {
        try {
          const parts = orderId.split("-");
          const bookingId = parts[1];

          if (bookingId) {
            await axiosInstance.patch(`/booking/ubah/${bookingId}/status`, {
              status: "dibayar",
            });
            setStatus("success");
            setMessage("Pembayaran Berhasil! Lapangan Anda telah dipesan.");
          } else {
            setStatus("error");
            setMessage("Gagal mengidentifikasi ID Booking.");
          }
        } catch (err) {
          console.error("Update status error:", err);
          setStatus("success");
          setMessage("Pembayaran Berhasil! Status akan segera diperbarui.");
        }
      } else if (isPending) {
        setStatus("pending");
        setMessage("Pembayaran sedang diproses. Silakan selesaikan pembayaran Anda.");
      } else {
        setStatus("error");
        setMessage("Pembayaran gagal, dibatalkan, atau kedaluwarsa.");
      }
    };

    const timer = setTimeout(() => {
      updateStatus();
    }, 1500);

    return () => clearTimeout(timer);
  }, [orderId, transactionStatus]);

  const renderContent = () => {
    switch (status) {
      case "loading":
        return (
          <div className="status-container">
            <Spinner animation="grow" variant="primary" style={{ width: '3rem', height: '3rem' }} />
            <h4 className="mt-4 fw-bold">Memverifikasi Pembayaran...</h4>
            <p className="text-muted">Jangan tutup halaman ini</p>
          </div>
        );
      case "success":
        return (
          <div className="status-container success">
            <FaCheckCircle className="status-icon" />
            <h2 className="mt-2 fw-bold text-dark">Berhasil!</h2>
            <p className="text-muted px-4">{message}</p>
            <div className="order-details">
              <div className="order-row">
                <span className="order-label">Order ID</span>
                <span className="order-value">{orderId}</span>
              </div>
              <div className="order-row">
                <span className="order-label">Status</span>
                <span className="order-value text-success">Settled</span>
              </div>
            </div>
            <Button variant="success" className="mt-4 btn-premium bg-success" onClick={() => navigate("/booking/saya")}>
              Lihat Riwayat Booking
            </Button>
          </div>
        );
      case "pending":
        return (
          <div className="status-container pending">
            <FaClock className="status-icon" />
            <h2 className="mt-2 fw-bold text-dark">Menunggu Pembayaran</h2>
            <p className="text-muted px-4">{message}</p>
            <div className="order-details">
              <div className="order-row">
                <span className="order-label">Order ID</span>
                <span className="order-value">{orderId}</span>
              </div>
            </div>
            <Button variant="warning" className="mt-4 btn-premium text-white" onClick={() => navigate("/booking/saya")}>
              Cek Status Nanti
            </Button>
          </div>
        );
      case "error":
      default:
        return (
          <div className="status-container error">
            <FaTimesCircle className="status-icon" />
            <h2 className="mt-2 fw-bold text-dark">Oops! Ada Masalah</h2>
            <p className="text-muted px-4">{message}</p>
            <Button variant="danger" className="mt-4 btn-premium bg-danger" onClick={() => navigate("/booking/saya")}>
              Kembali ke Booking
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="payment-finish-page">
      <MyNavbar />
      <Container className="d-flex align-items-center justify-content-center content-wrapper">
        <Card className="payment-card shadow-lg border-0">
          <Card.Body className="p-5 text-center">
            {renderContent()}
          </Card.Body>
        </Card>
      </Container>
      <Footer />
    </div>
  );
};

export default PaymentFinish;
