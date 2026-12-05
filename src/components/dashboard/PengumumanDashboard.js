import React from "react";
import { Container, Navbar, Nav, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Pengumuman from "./Pengumuman";

const PengumumanDashboard = () => {
  const navigate = useNavigate();

  const glassCard = {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "white",
    borderRadius: "15px",
  };

  return (
    <div className="user" style={{ backgroundColor: "black", minHeight: "100vh" }}>
      {/* Navbar */}
      <Navbar className="shadow-sm px-4" style={glassCard}>
        <Navbar.Brand className="text-light fw-bold fs-4">MAYOR - Pengumuman</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link onClick={() => navigate("/dashboard/userDashboard")} className="text-light">Kembali ke Dashboard</Nav.Link>
          <Nav.Link href="/" className="text-danger fw-bold">Keluar</Nav.Link>
        </Nav>
      </Navbar>

      <Container fluid className="p-4 text-white">
        <h2 className="mb-4">Pengumuman Permintaan</h2>
        <Card style={glassCard} className="p-3">
          <Pengumuman />
        </Card>
      </Container>
    </div>
  );
};

export default PengumumanDashboard;