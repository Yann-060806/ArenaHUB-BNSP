import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Button, Badge } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import axiosInstance from "../../utils/axiosInstance";
import Swal from "sweetalert2";
import "./BookingAdmin.css";

const BookingAdmin = () => {
  const [booking, setBooking] = useState([]);
  const [users, setUsers] = useState([]);
  const [lapangan, setLapangan] = useState([]);
  const { search } = useOutletContext();

  const getAllBooking = async () => {
    try {
      const res = await axiosInstance.get("booking");

      const filtered = res.data.data.filter(
        (item) => item.status !== "selesai" && item.status !== "ditolak",
      );

      setBooking(filtered);
    } catch (err) {
      console.log(err.response);
    }
  };

  const getUsers = async () => {
    try {
      const res = await axiosInstance.get("users");
      setUsers(res.data.data || []);
    } catch (err) {
      console.log(err.response);
    }
  };

  const getLapangan = async () => {
    try {
      const res = await axiosInstance.get("lapangan");
      setLapangan(res.data.data || []);
    } catch (err) {
      console.log(err.response);
    }
  };

  useEffect(() => {
    getAllBooking();
    getUsers();
    getLapangan();
  }, []);

  const userName = (id) => {
    const user = users.find((u) => u.id === id);
    return user ? user.nama : "-";
  };

  const lapanganName = (id) => {
    const lap = lapangan.find((l) => l.id === id);
    return lap ? lap.nama_lapangan : "-";
  };

  const renderStatus = (status) => {
    switch (status) {
      case "menunggu":
        return <Badge bg="warning">Menunggu</Badge>;
      case "disetujui":
        return <Badge bg="success">Disetujui</Badge>;
      case "dibayar":
        return <Badge bg="primary">Dibayar</Badge>;
      case "ditolak":
        return <Badge bg="danger">Ditolak</Badge>;
      case "selesai":
        return <Badge bg="secondary">Selesai</Badge>;
      default:
        return <Badge bg="dark">Unknown</Badge>;
    }
  };

  const handleSetujui = async (id) => {
    const confirm = await Swal.fire({
      title: "Yakin?",
      text: "Booking akan disetujui!",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Ya, setujui!",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axiosInstance.patch(`booking/ubah/${id}/status`, {
        status: "disetujui",
      });

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Booking disetujui",
        timer: 1500,
        showConfirmButton: false,
      });

      getAllBooking();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Terjadi kesalahan",
      });
    }
  };

  const handleTolak = async (id) => {
    const confirm = await Swal.fire({
      title: "Tolak Booking?",
      text: "Booking akan ditolak dan tidak bisa digunakan",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, tolak!",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axiosInstance.patch(`booking/ubah/${id}/status`, {
        status: "ditolak",
      });

      Swal.fire({
        icon: "success",
        title: "Ditolak!",
        text: "Booking berhasil ditolak",
        timer: 1500,
        showConfirmButton: false,
      });

      setBooking((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Terjadi kesalahan",
      });
    }
  };

  const handleSelesai = async (id) => {
    const confirm = await Swal.fire({
      title: "Selesaikan Booking?",
      text: "Status akan menjadi selesai",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, selesai!",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axiosInstance.patch(`booking/ubah/${id}/selesai`);

      Swal.fire({
        icon: "success",
        title: "Selesai!",
        text: "Booking selesai",
        timer: 1500,
        showConfirmButton: false,
      });

      setBooking((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Terjadi kesalahan",
      });
    }
  };

  const filteredBooking = booking.filter((item) => {
    const uName = userName(item.userId).toLowerCase();
    const lName = lapanganName(item.lapanganId).toLowerCase();
    const query = (search || "").toLowerCase();
    return uName.includes(query) || lName.includes(query);
  });

  return (
    <div className="card-table">
      <h2
        style={{ fontWeight: "bold", color: "#198754", fontFamily: "monserat" }}
      >
        Daftar Bookingan
      </h2>

      <Table striped bordered hover size="lg" className="mt-4">
        <thead className="thead-futsal">
          <tr>
            <th>No</th>
            <th>Nama User</th>
            <th>Lapangan</th>
            <th>Tanggal</th>
            <th>Mulai</th>
            <th>Selesai</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {filteredBooking.length > 0 ? (
            filteredBooking.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{userName(item.userId)}</td>
                <td>{lapanganName(item.lapanganId)}</td>
                <td>{item.tanggal}</td>
                <td>{item.jam_mulai}</td>
                <td>{item.jam_selesai}</td>

                <td>{renderStatus(item.status)}</td>

                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2"
                    onClick={() => handleSetujui(item.id)}
                    disabled={item.status !== "menunggu"}
                  >
                    Setujui
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="me-2"
                    onClick={() => handleTolak(item.id)}
                    disabled={item.status !== "menunggu"}
                  >
                    Tolak
                  </Button>

                  <Button
                    variant="outline-success"
                    size="sm"
                    onClick={() => handleSelesai(item.id)}
                    disabled={
                      item.status !== "disetujui" && item.status !== "dibayar"
                    }
                  >
                    Selesai
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} className="text-center py-4">
                <div className="text-muted">Data booking tidak ditemukan</div>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default BookingAdmin;
