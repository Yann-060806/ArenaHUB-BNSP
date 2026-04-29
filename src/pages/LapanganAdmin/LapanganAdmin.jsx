import { useState, useEffect } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import { Button } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import axios from "axios";
import Table from "react-bootstrap/Table";
import "./LapanganAdmin.css";
import { FaPlusCircle } from "react-icons/fa";

const LapanganAdmin = () => {
  const [lapangan, setLapangan] = useState([]);
  const [wilayahMap, setWilayahMap] = useState({});
  const [currentpage, setCurrentPage] = useState(1);

  const { search } = useOutletContext();
  const navigate = useNavigate();

  const ITEM_PER_PAGE = 5;

  const getLapangan = async () => {
    try {
      const result = await axiosInstance.get("/lapangan");
      setLapangan(result.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    const fetchNamesForCurrentLapangan = async () => {
      if (lapangan.length === 0) return;

      let newMap = { ...wilayahMap };
      let updated = false;

      for (let lap of lapangan) {
        const kid = lap.kecamatan_id;
        if (kid && !newMap[kid]) {
          try {
            const distRes = await axios.get(
              `https://www.emsifa.com/api-wilayah-indonesia/api/district/${kid}.json`,
            );
            const district = distRes.data;

            const regRes = await axios.get(
              `https://www.emsifa.com/api-wilayah-indonesia/api/regency/${district.regency_id}.json`,
            );
            const regency = regRes.data;

            const provRes = await axios.get(
              `https://www.emsifa.com/api-wilayah-indonesia/api/province/${regency.province_id}.json`,
            );
            const province = provRes.data;

            newMap[kid] = {
              provinsi: province.name,
              kota: regency.name,
              kecamatan: district.name,
            };
            updated = true;
          } catch (err) {
            console.error(`Gagal ambil wilayah untuk ID ${kid}`, err);
          }
        }
      }

      if (updated) setWilayahMap(newMap);
    };

    fetchNamesForCurrentLapangan();
  }, [lapangan]);

  const filterData = lapangan.filter((lap) =>
    lap.nama_lapangan?.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filterData.length / ITEM_PER_PAGE);

  const paginatedData = filterData.slice(
    (currentpage - 1) * ITEM_PER_PAGE,
    currentpage * ITEM_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
    getLapangan();
  }, [search]);

  const handleDelete = async (id) => {
    const msg = window.confirm("Apakah yakin ingin menghapus lapangan ini?");
    if (!msg) return;

    try {
      await axiosInstance.delete(`/lapangan/hapus/${id}`);
      getLapangan();
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleEdit = (id) => {
    navigate(`/dashboard/lapangan/ubah/${id}`);
  };

  return (
    <div className="card-table">
      <h2
        style={{ fontWeight: "bold", color: "#198754", fontFamily: "monserat" }}
      >
        Daftar Lapangan
      </h2>

      <div className="text-end mb-3">
        <Button
          as={NavLink}
          to={"/dashboard/lapangan/add"}
          variant="success"
          className="px-4 py-2 fw-bold"
          style={{ width: "fit-content" }}
        >
          <FaPlusCircle className="me-2" /> Tambah Lapangan
        </Button>
      </div>

      <Table striped bordered hover size="lg" className="mt-4 table">
        <thead className="thead-futsal">
          <tr>
            <th>No</th>
            <th>Nama Lapangan</th>
            <th>Provinsi</th>
            <th>Kota</th>
            <th>Kecamatan</th>
            <th>Alamat</th>
            <th>Harga</th>
            <th>Foto</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {filterData.length > 0 ? (
            paginatedData.map((l, index) => (
              <tr key={l.id}>
                <td>{(currentpage - 1) * ITEM_PER_PAGE + index + 1}</td>
                <td>{l.nama_lapangan}</td>
                <td>{wilayahMap[l.kecamatan_id]?.provinsi || "-"}</td>
                <td>{wilayahMap[l.kecamatan_id]?.kota || "-"}</td>
                <td>{wilayahMap[l.kecamatan_id]?.kecamatan || "-"}</td>
                <td>{l.alamat}</td>
                <td>Rp{l.harga.toLocaleString("id-ID")}/Jam</td>
                <td>
                  <img src={l.url} alt="foto" className="img-lapangan" />
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleEdit(l.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(l.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={9} className="text-center py-4">
                <div className="text-muted">Data lapangan tidak ditemukan</div>
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentpage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; Prev
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              className="btn-page"
              disabled={currentpage === i + 1}
              key={i}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="btn-page"
            disabled={currentpage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            &raquo; Next
          </button>
        </div>
      )}
    </div>
  );
};

export default LapanganAdmin;
