import React, { useEffect, useState } from "react";
import axios from "axios";
import "./css/manajemenscreening.css";

const Manajemenscreening = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedData, setSelectedData] = useState(null);
  const [dataScreening, setDataScreening] = useState([]);

  // ================================
  // FETCH DATA SCREENING
  // ================================
  useEffect(() => {
    axios
      .get("http://localhost:5000/admin/screening")
      .then((res) => {
        setDataScreening(res.data);
      })
      .catch((err) => console.error("Gagal fetch screening:", err));
  }, []);

  const filteredData = dataScreening.filter((d) =>
    d.nama.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus data screening ini?")) {
      axios
        .delete(`http://localhost:5000/admin/screening/${id}`)
        .then(() => {
          setDataScreening(dataScreening.filter((d) => d.id !== id));
        })
        .catch((err) => console.error("Gagal hapus:", err));
    }
  };

  return (
    <div className="screening-container">
      <h1 className="page-title">Manajemen Data Screening</h1>

      {/* SEARCH */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Cari nama..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Usia</th>
              <th>Jenis Kelamin</th>
              <th>Tanggal</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((d) => (
                <tr key={d.id}>
                  <td>{d.id}</td>
                  <td>{d.nama}</td>
                  <td>{d.usia}</td>
                  <td>{d.jenis_kelamin}</td>
                  <td>{d.created_at}</td>
                  <td>
                    <button className="btn lihat" onClick={() => setSelectedData(d)}>Lihat</button>
                    <button className="btn hapus" onClick={() => handleDelete(d.id)}>Hapus</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {selectedData && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Detail Screening</h2>
            <p><b>Nama:</b> {selectedData.nama}</p>
            <p><b>Usia:</b> {selectedData.usia}</p>
            <p><b>Jenis Kelamin:</b> {selectedData.jenis_kelamin}</p>
            <p><b>Riwayat:</b> {selectedData.riwayat}</p>
            <p><b>Jawaban:</b> {selectedData.jawaban}</p>
            <button className="btn batal" onClick={() => setSelectedData(null)}>Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Manajemenscreening;
