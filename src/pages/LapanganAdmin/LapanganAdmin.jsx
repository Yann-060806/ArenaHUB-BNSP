import { useState, useEffect } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import { Button } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import Table from "react-bootstrap/Table";
import "./LapanganAdmin.css";
import { FaPlusCircle } from "react-icons/fa";

const LapanganAdmin = () => {
  const [lapangan, setLapangan] = useState([]);
  const [currentpage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const navigate = useNavigate();

  const getLapangan = async () => {
    try {
      const result = await axiosInstance.get("/lapangan");
      setLapangan(result.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const filterData = lapangan.filter((lap) => {
    return lap.nama_lapangan?.toLowerCase().includes(search.toLowerCase());
  });

  const ITEM_PER_PAGE = 5;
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

  const handleEdit = async (id) => {
    navigate(`/dashboard/lapangan/ubah/${id}`);
  };

  return (
    <div className="card-table">
      <h2
        style={{ fontWeight: "bold", color: "#198754", fontFamily: "monserat" }}
      >
        Daftar Lapangan
      </h2>
      <div className="d-flex justify-content-end">
        <Button
          as={NavLink}
          to={"/dashboard/lapangan/add"}
          variant="success"
          className="p-2"
        >
          <FaPlusCircle /> Tambah Lapangan
        </Button>
      </div>
      <Table striped bordered hover size="lg" className="mt-4 table">
        <thead className="thead-futsal">
          <tr>
            <th>No</th>
            <th>Nama Lapangan</th>
            <th>Lokasi</th>
            <th>Harga</th>
            <th>Foto</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((l, index) => (
            <tr key={index}>
              <td>{(currentpage - 1) * ITEM_PER_PAGE + index + 1}</td>
              <td>{l.nama_lapangan}</td>
              <td>{l.lokasi}</td>
              <td>Rp{l.harga.toLocaleString("id-ID")}/Jam</td>
              <td>
                <img src={l.url} alt="foto" className="img-lapangan" />
              </td>
              <td>
                <Button
                  variant="outline-primary"
                  className="me-2"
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
              </td>
            </tr>
          ))}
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
