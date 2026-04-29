import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaFutbol } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [provinces, setProvinces] = useState([]);
  const [regencies, setRegencies] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedRegency, setSelectedRegency] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  useEffect(() => {
    axios
      .get("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json")
      .then((res) => setProvinces(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (!selectedProvince) return;

    axios
      .get(
        `https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${selectedProvince}.json`,
      )
      .then((res) => {
        setRegencies(res.data);
        setDistricts([]);
        setSelectedRegency("");
        setSelectedDistrict("");
      })
      .catch((err) => console.error(err));
  }, [selectedProvince]);

  useEffect(() => {
    if (!selectedRegency) return;

    axios
      .get(
        `https://www.emsifa.com/api-wilayah-indonesia/api/districts/${selectedRegency}.json`,
      )
      .then((res) => {
        setDistricts(res.data);
        setSelectedDistrict("");
      })
      .catch((err) => console.error(err));
  }, [selectedRegency]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("https://zaul.petik.or.id/api/auth/register", {
        nama,
        email,
        password,
        confirm_password: confirmPassword,

        provinsi_id: selectedProvince,
        kota_id: selectedRegency,
        kecamatan_id: selectedDistrict,
      });

      navigate("/login");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="register-page">
      <Container fluid>
        <Row className="min-vh-100">
          <Col
            md={6}
            className="d-flex justify-content-center align-items-center"
          >
            <Card className="register-card p-4">
              <h3 className="text-center mb-4 fw-bold text-success">Daftar</h3>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Nama</Form.Label>
                  <Form.Control
                    type="text"
                    onChange={(e) => setNama(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Konfirmasi Password</Form.Label>
                  <Form.Control
                    type="password"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Provinsi</Form.Label>
                  <Form.Select
                    onChange={(e) => setSelectedProvince(e.target.value)}
                  >
                    <option value="">Pilih Provinsi</option>
                    {provinces.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Kota / Kabupaten</Form.Label>
                  <Form.Select
                    onChange={(e) => setSelectedRegency(e.target.value)}
                    disabled={!selectedProvince}
                  >
                    <option value="">Pilih Kota</option>
                    {regencies.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Kecamatan</Form.Label>
                  <Form.Select
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    disabled={!selectedRegency}
                  >
                    <option value="">Pilih Kecamatan</option>
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div className="d-flex gap-2 mt-4">
                  <Button
                    variant="outline-secondary"
                    className="w-50"
                    onClick={() => navigate("/")}
                  >
                    Batal
                  </Button>
                  <Button variant="success" className="w-50" type="submit">
                    Daftar
                  </Button>
                </div>
              </Form>

              <div className="text-center mt-4">
                <p className="small text-muted">
                  Sudah punya akun?{" "}
                  <NavLink
                    to="/login"
                    className="text-success fw-bold text-decoration-none"
                  >
                    Login di sini
                  </NavLink>
                </p>
              </div>
            </Card>
          </Col>

          <Col
            md={6}
            className="d-none d-md-flex flex-column justify-content-center align-items-center register-right"
          >
            <div className="text-center text-white">
              <FaFutbol size={80} className="mb-3" />
              <h1 className="fw-bold">ArenaHub</h1>
              <p>Buat akun dan mulai booking sekarang</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Register;
