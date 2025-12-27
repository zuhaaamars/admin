import React, { useEffect, useState } from "react";
import axios from "axios";
import { AiOutlinePlus } from "react-icons/ai";
import "./css/manajemenberita.css";

export default function ManajemenBerita() {
  const [dataBerita, setDataBerita] = useState([]);
  const [selectedBerita, setSelectedBerita] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/admin/berita";

  // ======================
// CREATE
// ======================
const handleCreate = async () => {
  try {
    const formData = new FormData();
    formData.append("judul", selectedBerita.judul);
    formData.append("deskripsi", selectedBerita.deskripsi);
    formData.append("url", selectedBerita.url || "");

    if (selectedBerita.gambar instanceof File) {
      formData.append("gambar", selectedBerita.gambar);
    }

    await axios.post(API_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    alert("Berita berhasil ditambahkan");
    setSelectedBerita(null);
    fetchBerita();
  } catch (error) {
    alert("Gagal menambahkan berita");
  }
};

  // ======================
  // READ
  // ======================
  const fetchBerita = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setDataBerita(res.data.data);
    } catch (error) {
      alert("Gagal mengambil data berita");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBerita();
  }, []);

  // ======================
  // DELETE
  // ======================
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus berita ini?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("Berita berhasil dihapus");
      fetchBerita();
    } catch (error) {
      alert("Gagal menghapus berita");
    }
  };

  // ======================
  // UPDATE
  // ======================
  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("judul", selectedBerita.judul);
      formData.append("deskripsi", selectedBerita.deskripsi);
      formData.append("url", selectedBerita.url || "");

      // gambar OPTIONAL
      if (selectedBerita.gambar instanceof File) {
        formData.append("gambar", selectedBerita.gambar);
      }

      await axios.put(
        `${API_URL}/${selectedBerita.id_berita}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Berita berhasil diperbarui");
      setSelectedBerita(null);
      fetchBerita();
    } catch (error) {
      alert("Gagal memperbarui berita");
    }
  };

  // ======================
  // FILTER
  // ======================
  const filteredData = dataBerita.filter((item) =>
    item.judul.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="faskes-container">
      <h1 className="page-title">Manajemen Berita</h1>

      {/* SEARCH */}
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Cari judul berita..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Judul</th>
              <th>Deskripsi</th>
              <th>Tanggal</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" align="center">Memuat data...</td>
              </tr>
            ) : filteredData.length ? (
              filteredData.map((item, index) => (
                <tr key={item.id_berita}>
                  <td>{index + 1}</td>
                  <td>{item.judul}</td>
                  <td>{item.deskripsi}</td>
                  <td>{new Date(item.created_at).toLocaleDateString("id-ID")}</td>
                  <td>
                    <button
                      className="btn lihat"
                      onClick={() => setSelectedBerita(item)}
                    >
                      Lihat
                    </button>

                    <button
                      className="btn edit"
                      onClick={() =>
                        setSelectedBerita({ ...item, isEdit: true })
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn hapus"
                      onClick={() => handleDelete(item.id_berita)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" align="center">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ADD BUTTON */}
      <div style={{ textAlign: "right", marginTop: 15 }}>
        <button
          className="btn tambah"
          onClick={() => setSelectedBerita({})}
        >
          <AiOutlinePlus /> Tambah Berita
        </button>
      </div>

      {/* MODAL */}
      {selectedBerita && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>
              {selectedBerita.isEdit
                ? "Edit Berita"
                : selectedBerita.id_berita
                ? "Detail Berita"
                : "Tambah Berita"}
            </h2>

            {/* ADD */}
            {!selectedBerita.id_berita && (
              <>
                <input
                  placeholder="Judul"
                  onChange={(e) =>
                    setSelectedBerita({ ...selectedBerita, judul: e.target.value })
                  }
                />
                <textarea
                  placeholder="Deskripsi"
                  onChange={(e) =>
                    setSelectedBerita({
                      ...selectedBerita,
                      deskripsi: e.target.value,
                    })
                  }
                />
                <input
                  placeholder="URL"
                  onChange={(e) =>
                    setSelectedBerita({ ...selectedBerita, url: e.target.value })
                  }
                />
                <input
                  type="file"
                  onChange={(e) =>
                    setSelectedBerita({
                      ...selectedBerita,
                      gambar: e.target.files[0],
                    })
                  }
                />
                <button className="btn simpan" onClick={handleCreate}>
                  Simpan
                </button>

              </>
            )}

            {/* UPDATE */}
            {selectedBerita.isEdit && (
              <>
                <input
                  value={selectedBerita.judul}
                  onChange={(e) =>
                    setSelectedBerita({ ...selectedBerita, judul: e.target.value })
                  }
                />
                <textarea
                  value={selectedBerita.deskripsi}
                  onChange={(e) =>
                    setSelectedBerita({
                      ...selectedBerita,
                      deskripsi: e.target.value,
                    })
                  }
                />
                <input
                  value={selectedBerita.url || ""}
                  onChange={(e) =>
                    setSelectedBerita({ ...selectedBerita, url: e.target.value })
                  }
                />
                <input
                  type="file"
                  onChange={(e) =>
                    setSelectedBerita({
                      ...selectedBerita,
                      gambar: e.target.files[0],
                    })
                  }
                />
                <button className="btn simpan" onClick={handleUpdate}>
                  Update
                </button>
              </>
            )}

            {/* DETAIL */}
            {selectedBerita.id_berita && !selectedBerita.isEdit && (
              <>
                <p><b>Judul:</b> {selectedBerita.judul}</p>
                <p><b>Deskripsi:</b> {selectedBerita.deskripsi}</p>
                <p>
                  <b>Tanggal:</b>{" "}
                  {new Date(selectedBerita.created_at).toLocaleDateString("id-ID")}
                </p>
              </>
            )}

            <button className="btn batal" onClick={() => setSelectedBerita(null)}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
