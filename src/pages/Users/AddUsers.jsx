import { useEffect, useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { FaFileAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import axiosInstance from "../../utils/axiosInstance";
import img from "../../assets/addUser.svg";

const AddUsers = () => {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const [provinces, setProvinces] = useState([]);
  const [regencies, setRegencies] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedRegency, setSelectedRegency] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  const [serverErrors, setServerErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json")
      .then((res) => setProvinces(res.data))
      .catch((err) => console.log(err));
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
      });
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
      });
  }, [selectedRegency]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerErrors({});

    // Validasi Frontend
    const errors = {};
    if (!nama) errors.nama = "Nama wajib diisi";
    if (!email) errors.email = "Email wajib diisi";
    if (!password) errors.password = "Password wajib diisi";
    if (!role) errors.role = "Role wajib diisi";
    if (!selectedProvince) errors.provinsi_id = "Provinsi wajib diisi";
    if (!selectedRegency) errors.kota_id = "Kota wajib diisi";
    if (!selectedDistrict) errors.kecamatan_id = "Kecamatan wajib diisi";

    if (Object.keys(errors).length > 0) {
      setServerErrors(errors);
      return;
    }

    setLoading(true);

    try {
      await axiosInstance.post("/users/tambah", {
        nama,
        email,
        password,
        role,
        provinsi_id: selectedProvince,
        kota_id: selectedRegency,
        kecamatan_id: selectedDistrict,
      });

      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "User berhasil ditambahkan",
        confirmButtonColor: "#198754",
      });

      navigate(-1);
    } catch (error) {
      const errorData = error.response?.data;
      const errorsArray = errorData?.data || errorData?.errors;
      const message = errorData?.message || "";

      if (Array.isArray(errorsArray)) {
        const formattedErrors = {};
        errorsArray.forEach((err) => {
          formattedErrors[err.field] = err.message;
        });
        setServerErrors(formattedErrors);
      } else if (message.toLowerCase().includes("email")) {
        setServerErrors({ email: message });
      } else {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: message || "Terjadi kesalahan pada server",
          confirmButtonColor: "#198754",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const getError = (field) => serverErrors[field];

  return (
    <div>
      <Container>
        <h3
          style={{
            color: "#116b19ff",
            fontFamily: "monserat",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "100px",
            fontSize: "40px",
          }}
        >
          Tambah Users
        </h3>

        <Row>
          <Col md={6}>
            <img src={img} alt="foto" height={500} width={600} />
          </Col>

          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Nama</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan nama..."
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
                  type="text"
                  placeholder="Masukan email..."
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
                  placeholder="Masukan password..."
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
                <Form.Label>Role</Form.Label>
                <Form.Select
                  isInvalid={!!getError("role")}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setServerErrors((prev) => ({ ...prev, role: null }));
                  }}
                >
                  <option value="" hidden>
                    Pilih role
                  </option>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {getError("role")}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Provinsi</Form.Label>
                <Form.Select
                  isInvalid={!!getError("provinsi_id")}
                  onChange={(e) => {
                    setSelectedProvince(e.target.value);
                    setServerErrors((prev) => ({ ...prev, provinsi_id: null }));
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
                <Form.Label>Kota</Form.Label>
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

              <div className="mt-4 d-flex gap-2">
                <Button
                  variant="danger"
                  onClick={() => navigate(-1)}
                  className="px-4"
                >
                  Batal
                </Button>

                <Button variant="success" type="submit" className="px-4" disabled={loading}>
                  {loading ? "Menyimpan..." : <><FaFileAlt /> Simpan</>}
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AddUsers;
