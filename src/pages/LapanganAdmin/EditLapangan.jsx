import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Col, Container, Row } from "react-bootstrap";
import { FaFileAlt } from "react-icons/fa";
import Form from "react-bootstrap/Form";
import axios from "axios";
import Swal from "sweetalert2";
import axiosInstance from "../../utils/axiosInstance";
import img from "../../assets/editLapangan.svg";

const EditLapangan = () => {
  const navigate = useNavigate();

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

  const [serverErrors, setServerErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { id } = useParams();

  const getLapanganById = async () => {
    try {
      const res = await axiosInstance.get(`/lapangan/cari/${id}`);

      const data = res.data.data;

      setNamaLapangan(data.nama_lapangan);
      setAlamat(data.alamat);
      setHarga(data.harga);

      setSelectedProvince(data.provinsi_id);
      setSelectedRegency(data.kota_id);
      setSelectedDistrict(data.kecamatan_id);

      setPreview(data.url);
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
    getLapanganById();
  }, []);

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    setFoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerErrors({});
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("nama_lapangan", namaLapangan);
      formData.append("provinsi_id", selectedProvince);
      formData.append("kota_id", selectedRegency);
      formData.append("kecamatan_id", selectedDistrict);
      formData.append("alamat", alamat);
      formData.append("harga", harga);

      if (foto) {
        formData.append("foto", foto);
      }

      await axiosInstance.patch(`/lapangan/ubah/${id}`, formData);

      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Lapangan berhasil diperbarui",
        confirmButtonColor: "#198754",
      });

      navigate(-1);
    } catch (error) {
      const errorData = error.response?.data;
      if (errorData?.data && Array.isArray(errorData.data)) {
        const formattedErrors = {};
        errorData.data.forEach((err) => {
          formattedErrors[err.field] = err.message;
        });
        setServerErrors(formattedErrors);
      } else {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: errorData?.message || "Terjadi kesalahan saat memperbarui lapangan",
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
          Edit Lapangan
        </h3>

        <Row>
          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Nama Lapangan</Form.Label>
                <Form.Control
                  type="text"
                  value={namaLapangan}
                  isInvalid={!!getError("nama_lapangan")}
                  onChange={(e) => setNamaLapangan(e.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  {getError("nama_lapangan")}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Provinsi</Form.Label>
                <Form.Select
                  value={selectedProvince}
                  isInvalid={!!getError("provinsi_id")}
                  onChange={(e) => setSelectedProvince(e.target.value)}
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
                  value={selectedRegency}
                  isInvalid={!!getError("kota_id")}
                  onChange={(e) => setSelectedRegency(e.target.value)}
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
                  value={selectedDistrict}
                  isInvalid={!!getError("kecamatan_id")}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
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

              <Form.Group className="mb-3">
                <Form.Label>Alamat</Form.Label>
                <Form.Control
                  type="text"
                  value={alamat}
                  isInvalid={!!getError("alamat")}
                  onChange={(e) => setAlamat(e.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  {getError("alamat")}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Harga</Form.Label>
                <Form.Control
                  type="number"
                  value={harga}
                  isInvalid={!!getError("harga")}
                  onChange={(e) => setHarga(e.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  {getError("harga")}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group>
                <Form.Label>Foto</Form.Label>
                <Form.Control type="file" onChange={handleChangeImage} />
                {preview && <img src={preview} alt="preview" width={220} />}
              </Form.Group>

              <Button
                className="mt-3 me-2"
                variant="danger"
                onClick={() => navigate(-1)}
              >
                Batal
              </Button>

              <Button className="mt-3" variant="success" type="submit" disabled={loading}>
                {loading ? "Menyimpan..." : <><FaFileAlt /> Simpan</>}
              </Button>
            </Form>
          </Col>

          <Col md={6}>
            <img src={img} alt="foto" width={650} />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default EditLapangan;
