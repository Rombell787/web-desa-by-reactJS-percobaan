import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Navbar, Container, Nav, Offcanvas, Button } from "react-bootstrap";
import CreateAccount from "../pages/CreateAccount";
import LoginAccount from "../pages/LoginAccount";

const Navigation = () => {
    const navigate = useNavigate();

    const [showCreate, setShowCreate] = React.useState(false);
    const [showLogin, setShowLogin] = React.useState(false);
    const [showMenu, setShowMenu] = React.useState(false);

    const handleCloseCreate = () => setShowCreate(false);
    const handleShowCreate = () => setShowCreate(true);

    const handleCloseLogin = () => setShowLogin(false);
    const handleShowLogin = () => setShowLogin(true);

    const handleCloseMenu = () => setShowMenu(false);
    const handleShowMenu = () => setShowMenu(true);

    return (
        <div>
            <Navbar>
                <Container>
                    <Navbar.Brand className="text-light">MAYOR</Navbar.Brand>
                    <Nav>
                        <Nav.Link onClick={handleShowCreate} className="text-light">Buat Akun</Nav.Link>
                        <Nav.Link onClick={handleShowLogin} className="text-light">Masuk</Nav.Link>
                        <Nav.Link onClick={handleShowMenu} className="text-light">Menu</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>

            <Offcanvas show={showCreate} onHide={handleCloseCreate} style={{ width: "400vh", backgroundColor: "rgba(0,0,0,0.3)", backdropFilter: "blur(5px)", border: "none", }} >
                <Button variant="dark" onClick={handleCloseCreate} style={{ position: "fixed", top: 10, right: 10, zIndex: 1060, }} >X</Button>
                <Offcanvas.Body>
                    <CreateAccount />
                </Offcanvas.Body>
            </Offcanvas>

            <Offcanvas show={showLogin} onHide={handleCloseLogin} style={{ width: "400vh", backgroundColor: "rgba(0,0,0,0.3)", backdropFilter: "blur(5px)", border: "none", }} >
                <Button variant="dark" onClick={handleCloseLogin} style={{ position: "fixed", top: 10, right: 10, zIndex: 1060, }} >X</Button>
                <Offcanvas.Body>
                    <LoginAccount />
                </Offcanvas.Body>
            </Offcanvas>

            <Offcanvas show={showMenu} placement="end" onHide={handleCloseMenu} style={{ width: "200px", backgroundColor: "rgba(0,0,0,0.3)", backdropFilter: "blur(5px)", border: "none", }} >
                <Offcanvas.Body>
                    <Navbar>
                        <Container className="flex-column">
                            <Navbar.Brand className="text-light">Menu</Navbar.Brand>
                            <Nav className="flex-column">
                                <Nav.Link as={Link} to="/dashboard/userDashboard/:fullName" className="text-light">Dashboard</Nav.Link>
                                <Nav.Link as={Link} to="/dashboard/desa" className="text-light">Desa</Nav.Link>
                            </Nav>
                        </Container>
                    </Navbar>
                </Offcanvas.Body>
            </Offcanvas>
        </div>
    );
};

export default Navigation;
