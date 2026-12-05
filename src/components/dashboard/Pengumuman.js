import React, { useState, useEffect } from "react";
import { Card, ListGroup, Alert, Button, Modal } from "react-bootstrap";

const Pengumuman = () => {
  const [permintaan, setPermintaan] = useState([]);
  const [error, setError] = useState("");
  const [selectedPermintaan, setSelectedPermintaan] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchPermintaan();
  }, []);

  const fetchPermintaan = async () => {
    try {
      const response = await fetch("/api/permintaan/aktif");
      if (response.ok) {
        const data = await response.json();
        setPermintaan(data);
      } else {
        setError("Gagal memuat pengumuman.");
      }
    } catch (err) {
      setError("Terjadi kesalahan saat memuat pengumuman.");
    }
  };

  const handleSelesai = (item) => {
    setSelectedPermintaan(item);
    setShowModal(true);
  };

  const confirmSelesai = async () => {
    if (!selectedPermintaan) return;

    try {
      const user = JSON.parse(localStorage.getItem('user')); // Asumsi user disimpan di localStorage
      const response = await fetch(`/api/permintaan/selesai/${selectedPermintaan.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id }),
      });

      if (response.ok) {
        alert("Permintaan berhasil diselesaikan!");
        fetchPermintaan(); // Refresh list
      } else {
        const errorData = await response.json();
        alert(errorData.message);
      }
    } catch (err) {
      alert("Terjadi kesalahan.");
    }
    setShowModal(false);
  };

  const glassCard = {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "white",
    borderRadius: "15px",
  };

  return (
    <div>
      {error && <Alert variant="danger">{error}</Alert>}
      {permintaan.length > 0 ? (
        permintaan.map((item, index) => (
          <Card key={index} style={glassCard} className="mb-3 p-3">
            <Card.Body>
              <Card.Title>{item.produk} ({item.kategori})</Card.Title>
              <Card.Text>
                Jumlah: {item.jumlah}<br />
                Harga: Rp {item.harga.toLocaleString()}<br />
                Batas: {new Date(item.batas_akhir).toLocaleString()}
              </Card.Text>
              <Button variant="success" onClick={() => handleSelesai(item)}>Selesaikan</Button>
            </Card.Body>
          </Card>
        ))
      ) : (
        <p>Tidak ada permintaan aktif saat ini.</p>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Konfirmasi</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Apakah Anda ingin menyelesaikan permintaan ini? Sistem akan memeriksa ketersediaan produk.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Batal</Button>
          <Button variant="primary" onClick={confirmSelesai}>Ya</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Pengumuman;