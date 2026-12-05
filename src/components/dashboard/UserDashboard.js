import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Navbar, Nav, Button, Offcanvas } from "react-bootstrap";
import { Tooltip, ResponsiveContainer, Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts";

import "../../style/landingpage.css";
import LoadPack from "../../pages/LoadPack";
import MuatanBar from "../../pages/MuatanBar";
import LumbungPangan from "../../pages/LumbungPangan";
import KomposisiProduk from "../../pages/KomposisiProduk";

const UserDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [penjualan, setPenjualan] = useState([]);
  const [showCreate, setShowCreate] = useState(false);

  const glassCard = {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "white",
    borderRadius: "15px",
  };

  // Proteksi dashboard
  useEffect(() => {
    if (!location.state?.user) {
      navigate("/login");
    } else {
      setUser(location.state.user);
      fetchPenjualan();
    }
  }, [location, navigate]);

  const fetchPenjualan = async () => {
    try {
      const response = await fetch("/api/penjualan");
      if (response.ok) {
        const data = await response.json();
        setPenjualan(data);
      }
    } catch (err) {
      console.error("Gagal mengambil data penjualan");
    }
  };

  if (!user) return null;

  return (
    <div className="user">
      <Navbar className="shadow-sm px-4" style={glassCard}>
        <Navbar.Brand className="text-light fw-bold fs-4">MAYOR</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link onClick={() => setShowCreate(true)} className="text-light">Muat Produk</Nav.Link>
          <Nav.Link onClick={() => navigate("/edit-profil", { state: { user } })} className="text-light">Edit Profil</Nav.Link>
          <Nav.Link onClick={() => navigate("/login")} className="text-danger fw-bold">Keluar</Nav.Link>
        </Nav>
      </Navbar>

      <Container fluid className="p-4 text-white">
        <Row className="g-4">
          <Col md={3}>
            <Card className="p-3" style={glassCard}>
              <h6>{user.fullName}</h6>
              <small>{user.email}</small>
            </Card>
          </Col>

          <Col md={9}>
            <Card className="p-3" style={glassCard}>
              <h5>Statistik Penjualan</h5>
              <ResponsiveContainer height={300}>
                <LineChart data={penjualan}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="tanggal" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="total" stroke="#00C49F" />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>

          <Col md={4}><LumbungPangan /></Col>
          <Col md={5}><KomposisiProduk /></Col>
          <Col md={3}><MuatanBar /></Col>
        </Row>
      </Container>

      <Offcanvas show={showCreate} onHide={() => setShowCreate(false)}>
        <Offcanvas.Body>
          <LoadPack />
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default UserDashboard;
