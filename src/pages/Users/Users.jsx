import { useState, useEffect } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import { Button } from "react-bootstrap";
import axiosInstance from "../../utils/axiosInstance";
import Table from "react-bootstrap/Table";
import "./Users.css";
import { FaPlusCircle } from "react-icons/fa";

const Users = () => {
  const [user, setUser] = useState([]);
  const [currentpage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const navigate = useNavigate();

  const getUsers = async () => {
    try {
      const result = await axiosInstance.get("/users");
      // console.log(result.data.data);
      setUser(result.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const filterData = user.filter((lap) => {
    return lap.nama?.toLowerCase().includes(search.toLowerCase());
  });

  const ITEM_PER_PAGE = 10;
  const totalPages = Math.ceil(filterData.length / ITEM_PER_PAGE);

  const paginatedData = filterData.slice(
    (currentpage - 1) * ITEM_PER_PAGE,
    currentpage * ITEM_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
    getUsers();
  }, [search]);

  const handleDelete = async (id) => {
    const msg = window.confirm("Apakah yakin ingin menghapus user ini?");
    if (!msg) return;
    try {
      await axiosInstance.delete(`/users/hapus/${id}`);
      getUsers();
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleEdit = async (id) => {
    navigate(`/dashboard/users/ubah/${id}`);
  };

  return (
    <div className="card-table">
      <h2
        style={{ fontWeight: "bold", color: "#198754", fontFamily: "monserat" }}
      >
        Daftar Users
      </h2>
      <div className="text-end mb-3">
        <Button
          as={NavLink}
          to={"/dashboard/users/add"}
          variant="success"
          className="px-4 py-2 fw-bold"
          style={{ width: "fit-content" }}
        >
          <FaPlusCircle className="me-2" /> Tambah User
        </Button>
      </div>
      <Table striped bordered hover size="lg" className="mt-4 table">
        <thead className="thead-users">
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Email</th>
            <th>Role</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {filterData.length > 0 ? (
            paginatedData.map((u, index) => (
              <tr key={index}>
                <td>{(currentpage - 1) * ITEM_PER_PAGE + index + 1}</td>
                <td>{u.nama}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleEdit(u.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-4">
                <div className="text-muted">Data user tidak ditemukan</div>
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

export default Users;
