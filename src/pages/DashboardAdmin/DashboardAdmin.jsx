import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Table, Badge } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { MdOutlinePendingActions } from "react-icons/md";
import { IoStatsChartSharp } from "react-icons/io5";

const DashboardAdmin = () => {
  const [booking, setBooking] = useState([]);
  const [users, setUsers] = useState([]);
  const [lapangan, setLapangan] = useState([]);

  const [kpi, setKpi] = useState({
    total: 0,
    menunggu: 0,
    disetujui: 0,
    ditolak: 0,
  });

  const [chartData, setChartData] = useState([]);

  const getData = async () => {
    try {
      const res = await axiosInstance.get("/booking");
      const data = res.data.data;

      setBooking(data);

      const total = data.length;
      const menunggu = data.filter((b) => b.status === "menunggu").length;
      const disetujui = data.filter((b) => b.status === "disetujui").length;
      const ditolak = data.filter((b) => b.status === "ditolak").length;

      setKpi({ total, menunggu, disetujui, ditolak });

      const map = {};

      data.forEach((b) => {
        if (!map[b.tanggal]) {
          map[b.tanggal] = 0;
        }
        map[b.tanggal]++;
      });

      const chart = Object.keys(map).map((tgl) => ({
        tanggal: tgl,
        total: map[tgl],
      }));

      setChartData(chart);
    } catch (err) {
      console.log(err);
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
    getData();
    getLapangan();
    getUsers();
  }, []);

  const userName = (id) => {
    const user = users.find((u) => u.id === id);
    return user ? user.nama : "-";
  };

  const lapanganName = (id) => {
    const lap = lapangan.find((l) => l.id === id);
    return lap ? lap.nama_lapangan : "-";
  };

  return (
    <Container className="mt-2 mb-5">
      <h3
        className="mb-5"
        style={{
          fontFamily: "monserat",
          fontWeight: "bold",
          color: "#198754",
          fontSize: "40px",
        }}
      >
        <IoStatsChartSharp /> Dashboard Admin
      </h3>
      <Row className="mb-4 g-3">
        <Col md={3}>
          <Card
            className="p-3 shadow-sm border-0 rounded-4"
            style={{ background: "#eef2ff", borderLeft: "5px solid #4f46e5" }}
          >
            <div className="d-flex align-items-center">
              <div className="me-3 fs-1" style={{ color: "#4f46e5" }}>
                <MdOutlinePendingActions />
              </div>
              <div>
                <h6 className="mb-1 text-muted fw-bold" style={{ fontSize: "13px" }}>TOTAL BOOKING</h6>
                <h3 className="mb-0 fw-bold" style={{ color: "#1e1b4b" }}>{kpi.total}</h3>
              </div>
            </div>
          </Card>
        </Col>

        <Col md={3}>
          <Card
            className="p-3 shadow-sm border-0 rounded-4"
            style={{ background: "#fffbeb", borderLeft: "5px solid #d97706" }}
          >
            <div className="d-flex align-items-center">
              <div className="me-3 fs-1" style={{ color: "#d97706" }}>
                <MdOutlinePendingActions />
              </div>
              <div>
                <h6 className="mb-1 text-muted fw-bold" style={{ fontSize: "13px" }}>MENUNGGU</h6>
                <h3 className="mb-0 fw-bold" style={{ color: "#78350f" }}>{kpi.menunggu}</h3>
              </div>
            </div>
          </Card>
        </Col>

        <Col md={3}>
          <Card
            className="p-3 shadow-sm border-0 rounded-4"
            style={{ background: "#f0fdf4", borderLeft: "5px solid #16a34a" }}
          >
            <div className="d-flex align-items-center">
              <div className="me-3 fs-1" style={{ color: "#16a34a" }}>
                <MdOutlinePendingActions />
              </div>
              <div>
                <h6 className="mb-1 text-muted fw-bold" style={{ fontSize: "13px" }}>DISETUJUI</h6>
                <h3 className="mb-0 fw-bold" style={{ color: "#14532d" }}>{kpi.disetujui}</h3>
              </div>
            </div>
          </Card>
        </Col>

        <Col md={3}>
          <Card
            className="p-3 shadow-sm border-0 rounded-4"
            style={{ background: "#fef2f2", borderLeft: "5px solid #dc2626" }}
          >
            <div className="d-flex align-items-center">
              <div className="me-3 fs-1" style={{ color: "#dc2626" }}>
                <MdOutlinePendingActions />
              </div>
              <div>
                <h6 className="mb-1 text-muted fw-bold" style={{ fontSize: "13px" }}>DITOLAK</h6>
                <h3 className="mb-0 fw-bold" style={{ color: "#7f1d1d" }}>{kpi.ditolak}</h3>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
      <Card className="p-3 mb-4 mt-5 shadow-sm">
        <h5
          style={{
            fontFamily: "monserat",
            fontWeight: "bold",
            fontSize: "25px",
            color: "#030303ff",
          }}
        >
          {" "}
          Booking Trend
        </h5>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />

            <XAxis
              dataKey="tanggal"
              stroke="#999"
              tickFormatter={(tgl) =>
                new Date(tgl).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                })
              }
            />

            <YAxis stroke="#999" />

            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div
                      style={{
                        background: "#fff",
                        padding: "10px 15px",
                        borderRadius: "10px",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                      }}
                    >
                      <p style={{ margin: 0, fontWeight: "600" }}>
                        {new Date(label).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <p style={{ margin: 0, color: "#28a745" }}>
                        Total: {payload[0].value}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />

            <Bar
              dataKey="total"
              fill="#17743aff"
              radius={[8, 8, 0, 0]}
              barSize={80}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-4 shadow-sm border-0 rounded-4">
        <h5
          style={{
            fontFamily: "monserat",
            fontWeight: "bold",
            fontSize: "22px",
            color: "#1a1d21",
            marginBottom: "20px",
          }}
        >
          Booking Terbaru
        </h5>

        <Table hover responsive className="mb-0">
          <thead>
            <tr>
              <th className="bg-light text-muted fw-bold border-0 py-3">No</th>
              <th className="bg-light text-muted fw-bold border-0 py-3">User</th>
              <th className="bg-light text-muted fw-bold border-0 py-3">
                Lapangan
              </th>
              <th className="bg-light text-muted fw-bold border-0 py-3">
                Tanggal
              </th>
              <th className="bg-light text-muted fw-bold border-0 py-3">Jam</th>
              <th className="bg-light text-muted fw-bold border-0 py-3">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {booking.slice(0, 10).map((item, index) => (
              <tr key={item.id} className="align-middle">
                <td className="border-light py-3">{index + 1}</td>
                <td className="border-light py-3 fw-bold text-dark">
                  {userName(item.userId)}
                </td>
                <td className="border-light py-3">
                  {lapanganName(item.lapanganId)}
                </td>
                <td className="border-light py-3 text-muted">
                  {new Date(item.tanggal).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </td>
                <td className="border-light py-3 text-muted">
                  {item.jam_mulai} - {item.jam_selesai}
                </td>
                <td className="border-light py-3">
                  <Badge
                    pill
                    className="px-3 py-2"
                    bg={
                      item.status === "menunggu"
                        ? "warning"
                        : item.status === "disetujui"
                          ? "success"
                          : item.status === "ditolak"
                            ? "danger"
                            : "secondary"
                    }
                  >
                    {item.status.toUpperCase()}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
};

export default DashboardAdmin;
