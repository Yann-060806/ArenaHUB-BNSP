import { useEffect, useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { FaFileAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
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

    try {
      await axiosInstance.post("/users/tambah", {
        nama,
        email,
        password,
        role,

        provinsi: selectedProvince,
        kota: selectedRegency,
        kecamatan: selectedDistrict,
      });

      navigate(-1);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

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
              <Form.Group>
                <Form.Label>Nama</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan nama..."
                  onChange={(e) => setNama(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan email..."
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Masukan password..."
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Role</Form.Label>
                <Form.Select onChange={(e) => setRole(e.target.value)}>
                  <option value="" hidden>
                    Pilih role
                  </option>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </Form.Select>
              </Form.Group>

              <Form.Group>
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

              <Form.Group>
                <Form.Label>Kota</Form.Label>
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

              <Form.Group>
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

              <div className="mt-4 d-flex gap-2">
                <Button
                  variant="danger"
                  onClick={() => navigate(-1)}
                  className="px-4"
                >
                  Batal
                </Button>

                <Button variant="success" type="submit" className="px-4">
                  <FaFileAlt /> Simpan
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
