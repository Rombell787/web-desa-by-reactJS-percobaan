import React, { useState } from "react";
import { Container, Row, Col, Card, Navbar, Nav, Button, Modal, Tabs, Tab } from "react-bootstrap";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const glass = {
  background: "rgba(255,255,255,0.12)",
  border: "1px solid rgba(255,255,255,0.2)",
  backdropFilter: "blur(12px)",
  color: "white",
  borderRadius: "18px"
};

// Dummy desa contoh
const desaData = {
  id: "DS-88221",
  name: "Desa Merapi",
  alamat: "Kec. Gunung Kidul, Jawa Tengah",
  pembuat: "Sutrisno",
  totalAnggota: 14,
  logo: "https://i.imgur.com/jNNT4Jw.png" // gunakan logo CoC style
};

// Dummy anggota seperti menu anggota clan
const dummyAnggota = [
  { nama: "Budi", kontribusi: 240, rank: "Elder" },
  { nama: "Rinto", kontribusi: 180, rank: "Member" },
  { nama: "Salsa", kontribusi: 390, rank: "Co-Leader" },
  { nama: "Dika", kontribusi: 120, rank: "Member" }
];

// Dummy produksi
const produksiBidang = [
  { name: "Pertanian", value: 44, color: "#27ff6c" },
  { name: "Perikanan", value: 21, color: "#00c2ff" },
  { name: "Peternakan", value: 12, color: "#ff9e00" },
  { name: "Pertambangan", value: 8, color: "#ff3b3b" }
];

const DesaDashboard = () => {
  const [showJoin, setShowJoin] = useState(false);

  return (
    <div className="trending">
      {/* NAVBAR */}
      <Navbar className="shadow-sm px-4" style={glass}>
        <Navbar.Brand className="text-light fw-bold fs-4">MAYOR</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="/dashboard/desa" className="text-light">Desa</Nav.Link>
          <Nav.Link href="/" className="text-danger fw-bold">Keluar</Nav.Link>
        </Nav>
      </Navbar>

      {/* HEADER CLAN / DESA */}
      <Container className="mt-4">
        <Card style={{ ...glass, padding: "20px" }}>
          <Row className="align-items-center">

            {/* Logo */}
            <Col md="auto">
              <img
                src={desaData.logo}
                alt="logo desa"
                style={{ width: 100, height: 100, borderRadius: 20 }}
              />
            </Col>

            {/* Info desa */}
            <Col>
              <h3 className="fw-bold text-white">{desaData.name}</h3>
              <div><strong>ID:</strong> {desaData.id}</div>
              <div><strong>Alamat:</strong> {desaData.alamat}</div>
              <div><strong>Ketua Desa:</strong> {desaData.pembuat}</div>
              <div><strong>Anggota:</strong> {dummyAnggota.length}</div>
            </Col>

            {/* Tombol Join seperti CoC */}
            <Col md="auto">
              <Button
                size="lg"
                variant="success"
                style={{ borderRadius: "10px", fontWeight: "bold" }}
                onClick={() => setShowJoin(true)}
              >
                Gabung Desa
              </Button>
            </Col>

          </Row>
        </Card>

        {/* TAB MENU ala Clan CoC */}
        <Tabs defaultActiveKey="info" className="mt-4">

          {/* TAB 1 – INFO DESA */}
          <Tab eventKey="info" title="Info Desa">
            <Card className="mt-3 p-3" style={glass}>
              <h5 className="fw-bold mb-3">Informasi Umum</h5>
              <p>
                Desa ini aktif dalam kegiatan pertanian, perikanan, peternakan dan pertambangan,
                serta menerima anggota baru yang ingin berkontribusi.
              </p>
            </Card>
          </Tab>

          {/* TAB 2 – ANGGOTA ala Clan Members */}
          <Tab eventKey="anggota" title="Anggota">

            <Card className="mt-3 p-3" style={glass}>
              <h5 className="fw-bold mb-3">Daftar Anggota</h5>

              <div style={{ maxHeight: "350px", overflowY: "auto" }}>
                {dummyAnggota.map((a, i) => (
                  <Card
                    key={i}
                    className="p-2 mb-2"
                    style={{
                      ...glass,
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      borderRadius: "14px"
                    }}
                  >
                    {/* Avatar */}
                    <div
                      style={{
                        width: 45,
                        height: 45,
                        background: "#444",
                        borderRadius: "50%",
                        marginRight: 15
                      }}
                    />

                    <div style={{ flexGrow: 1 }}>
                      <strong>{a.nama}</strong>
                      <div style={{ fontSize: "0.85rem", color: "#ccc" }}>
                        {a.rank}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">{a.kontribusi} kg</span>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>

          </Tab>

          {/* TAB 3 – PRODUKSI */}
          <Tab eventKey="produksi" title="Produksi">

            <Row className="mt-3">

              {produksiBidang.map((p, i) => (
                <Col md={6} lg={3} key={i}>
                  <Card className="p-3 mb-3" style={{
                    display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.12)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    backdropFilter: "blur(12px)",
                    color: "white",
                    borderRadius: "18px"
                  }}>
                    <h6 className="fw-bold">{p.name}</h6>
                    <PieChart width={180} height={160} >
                      <Pie
                        data={[p]}
                        dataKey="value"
                        cx="50%"
                        cy="50%"
                        outerRadius={70}
                        innerRadius={50}
                        startAngle={90}
                        endAngle={-270}

                      >
                        <Cell fill={p.color} />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                    <strong>{p.value} kg</strong>
                  </Card>
                </Col>
              ))}

            </Row>
          </Tab>

        </Tabs>
      </Container>

      {/* MODAL JOIN DESA */}
      <Modal show={showJoin} onHide={() => setShowJoin(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Gabung Desa</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Apakah kamu yakin ingin bergabung dengan <strong>{desaData.name}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowJoin(false)}>
            Batalkan
          </Button>
          <Button variant="success">Gabung</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DesaDashboard;
