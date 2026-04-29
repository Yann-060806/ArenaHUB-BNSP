import React, { useEffect, useState } from "react";
import { Table, Badge, Spinner } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import { useOutletContext } from "react-router-dom";

const HistoryAdmin = () => {
  const [history, setHistory] = useState([]);
  const [users, setUsers] = useState([]);
  const [lapangan, setLapangan] = useState([]);
  const [loading, setLoading] = useState(true);
  const { search } = useOutletContext();

  const getHistory = async () => {
    try {
      const res = await axiosInstance.get("/booking");
      const filtered = (res.data.data || []).filter((item) =>
        ["selesai", "ditolak"].includes(item.status),
      );
      setHistory(filtered);
    } catch (err) {
      console.log(err.response);
    } finally {
      setLoading(false);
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
    getHistory();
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

  const filteredHistory = history.filter((item) => {
    const uName = userName(item.userId).toLowerCase();
    const lName = lapanganName(item.lapanganId).toLowerCase();
    const query = search.toLowerCase();
    return uName.includes(query) || lName.includes(query);
  });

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
            {filteredHistory.length > 0 ? (
              filteredHistory.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{userName(item.userId)}</td>
                  <td>{lapanganName(item.lapanganId)}</td>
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
                <td colSpan={7} className="text-center py-4">
                  <div className="text-muted">Data riwayat tidak ditemukan</div>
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
