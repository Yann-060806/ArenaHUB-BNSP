import React, { useEffect, useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { FaFileAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import axiosInstance from "../../utils/axiosInstance";
import img from "../../assets/addLapangan.svg";

const AddLapangan = () => {
  const [namaLapangan, setNamaLapangan] = useState("");
  const [harga, setHarga] = useState("");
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
    setServerErrors((prev) => ({ ...prev, foto: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerErrors({});

    const errors = {};
    if (!namaLapangan) errors.nama_lapangan = "Nama lapangan wajib diisi";
    if (!selectedProvince) errors.provinsi_id = "Provinsi wajib diisi";
    if (!selectedRegency) errors.kota_id = "Kota wajib diisi";
    if (!selectedDistrict) errors.kecamatan_id = "Kecamatan wajib diisi";
    if (!alamat) errors.alamat = "Alamat wajib diisi";
    if (!harga) errors.harga = "Harga wajib diisi";
    if (!foto) errors.foto = "Foto wajib diisi";

    if (Object.keys(errors).length > 0) {
      setServerErrors(errors);
      return;
    }

    setLoading(true);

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

      if (foto) {
        formData.append("foto", foto);
      }

      await axiosInstance.post("/lapangan/tambah", formData);

      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Lapangan berhasil ditambahkan",
        confirmButtonColor: "#198754",
      });

      navigate(-1);
    } catch (error) {
      const errorData = error.response?.data;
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
          title: "Gagal",
          text: errorData?.message || "Terjadi kesalahan saat menambah lapangan",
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
          Tambah Lapangan
        </h3>

        <Row>
          <Col md={6}>
            <img src={img} alt="foto" height={500} width={600} />
          </Col>

          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Nama Lapangan</Form.Label>
                <Form.Control
                  type="text"
                  isInvalid={!!getError("nama_lapangan")}
                  onChange={(e) => {
                    setNamaLapangan(e.target.value);
                    setServerErrors((prev) => ({
                      ...prev,
                      nama_lapangan: null,
                    }));
                  }}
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
                  value={selectedRegency}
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
                  value={selectedDistrict}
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

              <Form.Group className="mb-3">
                <Form.Label>Alamat</Form.Label>
                <Form.Control
                  type="text"
                  isInvalid={!!getError("alamat")}
                  onChange={(e) => {
                    setAlamat(e.target.value);
                    setServerErrors((prev) => ({ ...prev, alamat: null }));
                  }}
                />
                <Form.Control.Feedback type="invalid">
                  {getError("alamat")}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Harga</Form.Label>
                <Form.Control
                  type="number"
                  isInvalid={!!getError("harga")}
                  onChange={(e) => {
                    setHarga(e.target.value);
                    setServerErrors((prev) => ({ ...prev, harga: null }));
                  }}
                />
                <Form.Control.Feedback type="invalid">
                  {getError("harga")}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Foto</Form.Label>
                <Form.Control
                  type="file"
                  isInvalid={!!getError("foto")}
                  onChange={handleChangeImg}
                />
                <Form.Control.Feedback type="invalid">
                  {getError("foto")}
                </Form.Control.Feedback>

                {preview && (
                  <img
                    src={preview}
                    alt="preview"
                    width={220}
                    className="mt-2 rounded shadow-sm"
                  />
                )}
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

export default AddLapangan;
