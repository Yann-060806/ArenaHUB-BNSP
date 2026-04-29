import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaFutbol } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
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

  const [serverErrors, setServerErrors] = useState({});
  const [loading, setLoading] = useState(false);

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
    setServerErrors({});
    setLoading(true);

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

      Swal.fire({
        icon: "success",
        title: "Registrasi Berhasil",
        text: "Silahkan login dengan akun baru Anda",
        confirmButtonColor: "#198754",
      });

      navigate("/login");
    } catch (error) {
      const errorData = error.response?.data;
      // console.log("Error response from backend:", errorData); 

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
          title: "Registrasi Gagal",
          text: errorData?.message || "Terjadi kesalahan pada server",
          confirmButtonColor: "#198754",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const getError = (field) => serverErrors[field];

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
                    isInvalid={!!getError("nama")}
                    onChange={(e) => {
                      setNama(e.target.value);
                      setServerErrors((prev) => ({ ...prev, nama: null }));
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {getError("nama")}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    isInvalid={!!getError("email")}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setServerErrors((prev) => ({ ...prev, email: null }));
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {getError("email")}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    isInvalid={!!getError("password")}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setServerErrors((prev) => ({ ...prev, password: null }));
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {getError("password")}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Konfirmasi Password</Form.Label>
                  <Form.Control
                    type="password"
                    isInvalid={!!getError("confirm_password")}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setServerErrors((prev) => ({
                        ...prev,
                        confirm_password: null,
                      }));
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {getError("confirm_password")}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Provinsi</Form.Label>
                  <Form.Select
                    isInvalid={!!getError("provinsi_id")}
                    onChange={(e) => {
                      setSelectedProvince(e.target.value);
                      setServerErrors((prev) => ({
                        ...prev,
                        provinsi_id: null,
                      }));
                    }}
                  >
                    <option value="">Pilih Provinsi</option>
                    {provinces.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {getError("provinsi_id")}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Kota / Kabupaten</Form.Label>
                  <Form.Select
                    isInvalid={!!getError("kota_id")}
                    onChange={(e) => {
                      setSelectedRegency(e.target.value);
                      setServerErrors((prev) => ({ ...prev, kota_id: null }));
                    }}
                    disabled={!selectedProvince}
                  >
                    <option value="">Pilih Kota</option>
                    {regencies.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {getError("kota_id")}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Kecamatan</Form.Label>
                  <Form.Select
                    isInvalid={!!getError("kecamatan_id")}
                    onChange={(e) => {
                      setSelectedDistrict(e.target.value);
                      setServerErrors((prev) => ({
                        ...prev,
                        kecamatan_id: null,
                      }));
                    }}
                    disabled={!selectedRegency}
                  >
                    <option value="">Pilih Kecamatan</option>
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {getError("kecamatan_id")}
                  </Form.Control.Feedback>
                </Form.Group>

                <div className="d-flex gap-2 mt-4">
                  <Button
                    variant="outline-secondary"
                    className="w-50"
                    onClick={() => navigate("/")}
                  >
                    Batal
                  </Button>
                  <Button variant="success" className="w-50" type="submit" disabled={loading}>
                    {loading ? "Loading..." : "Daftar"}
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
