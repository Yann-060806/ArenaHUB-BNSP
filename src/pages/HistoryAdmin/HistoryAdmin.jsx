import React, { useEffect, useState } from "react";
import { Table, Badge, Spinner } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";

const HistoryAdmin = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const getHistory = async () => {
    try {
      const res = await axiosInstance.get("/booking/history/admin");
      const filtered = res.data.data.filter((item) =>
        ["selesai", "ditolak"].includes(item.status),
      );
      setHistory(filtered);
    } catch (err) {
      console.log(err.response);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getHistory();
  }, []);

  return (
    <div className="card-table">
      <h2
        style={{ fontWeight: "bold", color: "#198754", fontFamily: "monserat" }}
      >
        Riwayat Bookingan
      </h2>

      {loading ? (
        <div className="text-center mt-4">
          <Spinner animation="border" />
          <p>Loading history...</p>
        </div>
      ) : (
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
            </tr>
          </thead>

          <tbody>
            {history.length > 0 ? (
              history.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.user?.nama || "-"}</td>
                  <td>{item.lapangan?.nama_lapangan || "-"}</td>
                  <td>{item.tanggal}</td>
                  <td>{item.jam_mulai}</td>
                  <td>{item.jam_selesai}</td>
                  <td>
                    <Badge
                      bg={
                        item.status === "selesai"
                          ? "success"
                          : item.status === "ditolak"
                            ? "danger"
                            : "secondary"
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center">
                  Belum ada history booking
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default HistoryAdmin;
