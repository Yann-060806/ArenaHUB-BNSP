import React, { useEffect, useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { FaFileAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import axiosInstance from "../../utils/axiosInstance";
import img from "../../assets/addLapangan.svg";

const AddLapangan = () => {
  const [namaLapangan, setNamaLapangan] = useState("");
  const [harga, setHarga] = useState(0);
  const [alamat, setAlamat] = useState("");

  const [foto, setFoto] = useState(null);
  const [preview, setPreview] = useState(null);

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
      })
      .catch((err) => console.log(err));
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
      .catch((err) => console.log(err));
  }, [selectedRegency]);

  const handleChangeImg = (e) => {
    const file = e.target.files[0];
    setFoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        nama_lapangan: namaLapangan,
        provinsi_id: selectedProvince,
        kota_id: selectedRegency,
        kecamatan_id: selectedDistrict,
        alamat: alamat,
        harga: harga,
      };

      const formData = new FormData();

      Object.keys(payload).forEach((key) => {
        formData.append(key, payload[key]);
      });

      formData.append("foto", foto);

      await axiosInstance.post("/lapangan/tambah", formData);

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
          Tambah Lapangan
        </h3>

        <Row>
          <Col md={6}>
            <img src={img} alt="foto" height={500} width={600} />
          </Col>

          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group>
                <Form.Label>Nama Lapangan</Form.Label>
                <Form.Control
                  type="text"
                  onChange={(e) => setNamaLapangan(e.target.value)}
                />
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
                  value={selectedDistrict}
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

              <Form.Group>
                <Form.Label>Alamat</Form.Label>
                <Form.Control
                  type="text"
                  onChange={(e) => setAlamat(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Harga</Form.Label>
                <Form.Control
                  type="number"
                  onChange={(e) => setHarga(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Foto</Form.Label>
                <Form.Control type="file" onChange={handleChangeImg} />

                {preview && <img src={preview} alt="preview" width={220} />}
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

export default AddLapangan;
