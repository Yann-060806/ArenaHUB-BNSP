import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Col, Container, Row } from "react-bootstrap";
import { FaFileAlt } from "react-icons/fa";
import Form from "react-bootstrap/Form";
import axios from "axios";
import axiosInstance from "../../utils/axiosInstance";
import img from "../../assets/editUser.svg";

const EditUsers = () => {
  const navigate = useNavigate();

  const { id } = useParams();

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

  const getUsersById = async () => {
    try {
      const users = await axiosInstance.get(`/users/cari/${id}`);

      const data = users.data.data;

      setNama(data.nama);
      setEmail(data.email);
      setRole(data.role);

      setSelectedProvince(data.provinsi || "");
      setSelectedRegency(data.kota || "");
      setSelectedDistrict(data.kecamatan || "");
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    axios
      .get("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json")
      .then((res) => setProvinces(res.data));
  }, []);

  useEffect(() => {
    if (!selectedProvince) return;

    axios
      .get(
        `https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${selectedProvince}.json`,
      )
      .then((res) => setRegencies(res.data));
  }, [selectedProvince]);

  useEffect(() => {
    if (!selectedRegency) return;

    axios
      .get(
        `https://www.emsifa.com/api-wilayah-indonesia/api/districts/${selectedRegency}.json`,
      )
      .then((res) => setDistricts(res.data));
  }, [selectedRegency]);

  useEffect(() => {
    getUsersById();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axiosInstance.patch(`/users/ubah/${id}`, {
        nama,
        email,
        password: password ? password : undefined,
        role,

        provinsi: selectedProvince,
        kota: selectedRegency,
        kecamatan: selectedDistrict,
      });

      navigate(-1);
    } catch (error) {
      console.log(error.response);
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
          Edit User
        </h3>

        <Row>
          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group>
                <Form.Label>Nama</Form.Label>
                <Form.Control
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Kosongkan jika tidak diubah"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Role</Form.Label>
                <Form.Select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="">Pilih role</option>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </Form.Select>
              </Form.Group>

              <Form.Group>
                <Form.Label>Provinsi</Form.Label>
                <Form.Select
                  value={selectedProvince}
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
                  value={selectedRegency}
                  onChange={(e) => setSelectedRegency(e.target.value)}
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
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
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

          <Col md={6}>
            <img src={img} alt="foto" height={500} width={600} />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default EditUsers;
