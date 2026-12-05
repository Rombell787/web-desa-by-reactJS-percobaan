import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Card, Button, Container, Row, Col, Offcanvas, Nav, Navbar, Modal, Form, ListGroup } from "react-bootstrap";

import CreateDesa from "../../pages/CreateDesa";

const glassCard = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  color: "white",
  borderRadius: "15px",
};

const Desa = () => {
  const location = useLocation();
  const user = location.state?.user || { id: "0", name: "Guest" };

  const [desaList, setDesaList] = useState([]);

  const addDesa = (newDesa) => {
    setDesaList([...desaList, newDesa]);
  };

  const [showCreate, setShowCreate] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");

  const handleCloseCreate = () => setShowCreate(false);
  const handleShowCreate = () => setShowCreate(true);

  const handleCloseSearch = () => setShowSearch(false);
  const handleShowSearch = () => setShowSearch(true);

  const filteredDesa = desaList.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="trending">
      {/* Navbar */}
      <Navbar className="shadow-sm " style={glassCard}>
        <Navbar.Brand className="text-light fw-bold fs-4">MAYOR</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link onClick={handleShowSearch} className="text-light">Cari Desa</Nav.Link>
          <Nav.Link onClick={handleShowCreate} className="text-light">Buat Desa</Nav.Link>
          <Nav.Link href="/dashboard/userDashboard/:email" className="text-light">Dashboard</Nav.Link>
          <Nav.Link href="/" className="text-danger fw-bold">Keluar</Nav.Link>
        </Nav>
      </Navbar>

      <Container className="mt-3">
        <Row xs={1} md={2} lg={3} className="g-3">
          {desaList.length > 0 ? (
            desaList.map((d) => (
              <Col key={d.id}>
                <Card className="shadow-sm h-100 text-white" style={{ backgroundColor: "gray" }}>
                  <Card.Body>
                    <Card.Title>{d.name}</Card.Title>
                    <hr style={{ margin: "1px" }} />
                    <Card.Text>
                      <strong>ID:</strong> {d.id} <br />
                      <strong>Kode Pos:</strong> {d.kodepos} <br />
                      <strong>Alamat:</strong> {d.alamat} <br />
                      <strong>Pembuat:</strong> {d.pembuat}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <p className="text-light mt-4">Belum ada desa yang dibuat.</p>
          )}
        </Row>
      </Container>

      {/* Modal Search */}
      <Modal show={showSearch} onHide={handleCloseSearch} centered>
        <Modal.Body>
          <Form.Control type="text" placeholder="Masukkan nama desa" value={query} onChange={(e) => setQuery(e.target.value)} className="mb-3" />
          {filteredDesa.length > 0 ? (
            <ListGroup>
              {filteredDesa.map((d) => (
                <ListGroup.Item key={d.id}>
                  <strong>{d.name}</strong> - {d.alamat}
                </ListGroup.Item>
              ))}
            </ListGroup>
          ) : (
            <p className="text-center text-muted">Desa tidak ditemukan</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseSearch}>Tutup</Button>
        </Modal.Footer>
      </Modal>

      {/* Offcanvas Create */}
      <Offcanvas show={showCreate} onHide={handleCloseCreate} style={{ width: "400px", backgroundColor: "rgba(0,0,0,0.3)", backdropFilter: "blur(5px)", border: "none" }}>
        <Button variant="dark" onClick={handleCloseCreate} style={{ position: "fixed", top: 10, right: 10, zIndex: 1060 }}>X</Button>
        <Offcanvas.Body>
          <CreateDesa onCreate={addDesa} handleClose={handleCloseCreate} user={user} />
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default Desa;
