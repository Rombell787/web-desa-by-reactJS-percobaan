import React, { useState, useEffect } from "react";
import { Table, Button, Form, Modal, Alert } from "react-bootstrap";

const LumbungPangan = () => {
  const [produk, setProduk] = useState([]);
  const [penjualan, setPenjualan] = useState([]);
  const [filteredProduk, setFilteredProduk] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [showEdit, setShowEdit] = useState(false);
  const [editingProduk, setEditingProduk] = useState(null);
  const [editForm, setEditForm] = useState({ kategori: "", jumlah: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setFilteredProduk(produk.filter(p => p.barang.toLowerCase().includes(search.toLowerCase())));
  }, [produk, search]);

  const fetchData = async () => {
    try {
      const [produkRes, penjualanRes] = await Promise.all([
        fetch("/api/produk"),
        fetch("/api/penjualan")
      ]);
      if (produkRes.ok) setProduk(await produkRes.json());
      if (penjualanRes.ok) setPenjualan(await penjualanRes.json());
    } catch (err) {
      setError("Terjadi kesalahan.");
    }
  };

  const getKeluar = (barang) => {
    return penjualan.filter(p => p.produk === barang).reduce((sum, p) => sum + p.jumlah, 0);
  };

  const handleEdit = (p) => {
    setEditingProduk(p);
    setEditForm({ kategori: p.kategori, jumlah: p.jumlah });
    setShowEdit(true);
  };

  const saveEdit = async () => {
    try {
      const response = await fetch(`/api/produk/${editingProduk.barang}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      if (response.ok) {
        fetchData();
        setShowEdit(false);
      } else {
        setError("Gagal update produk.");
      }
    } catch (err) {
      setError("Terjadi kesalahan.");
    }
  };

  const handleDelete = async (barang) => {
    if (window.confirm("Hapus produk ini?")) {
      try {
        const response = await fetch(`/api/produk/${barang}`, { method: "DELETE" });
        if (response.ok) {
          fetchData();
        } else {
          setError("Gagal hapus produk.");
        }
      } catch (err) {
        setError("Terjadi kesalahan.");
      }
    }
  };

  return (
    <div>
      <h4 className="mb-3">Lumbung Pangan</h4>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form.Control
        type="text"
        placeholder="Cari barang..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-3"
      />
      <div style={{ maxHeight: "300px", overflowY: "auto" }}>
        <Table bordered variant="dark" size="sm">
          <thead>
            <tr>
              <th>Barang</th>
              <th>Kategori</th>
              <th>Masuk</th>
              <th>Keluar</th>
              <th>Waktu</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredProduk.map((p, i) => (
              <tr key={i}>
                <td>{p.barang}</td>
                <td>{p.kategori}</td>
                <td className="text-success fw-bold">{p.jumlah}</td>
                <td className="text-danger fw-bold">{getKeluar(p.barang)}</td>
                <td>{new Date(p.tanggal).toLocaleString()}</td>
                <td>
                  <Button size="sm" variant="warning" onClick={() => handleEdit(p)}>Edit</Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(p.barang)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      <Modal show={showEdit} onHide={() => setShowEdit(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Produk</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Kategori</Form.Label>
            <Form.Control as="select" value={editForm.kategori} onChange={(e) => setEditForm({ ...editForm, kategori: e.target.value })}>
              <option value="pertanian">Pertanian</option>
              <option value="perikanan">Perikanan</option>
              <option value="peternakan">Peternakan</option>
              <option value="perkebunan">Perkebunan</option>
              <option value="pertambangan">Pertambangan</option>
            </Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Jumlah</Form.Label>
            <Form.Control type="number" value={editForm.jumlah} onChange={(e) => setEditForm({ ...editForm, jumlah: parseInt(e.target.value) })} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEdit(false)}>Batal</Button>
          <Button variant="primary" onClick={saveEdit}>Simpan</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LumbungPangan;
