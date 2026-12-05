import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Container, Row, Col, Offcanvas, Button, Nav, Navbar } from 'react-bootstrap';
import Navigation from "./Navigation"
import CreateAccount from "../pages/CreateAccount";


const Homepage = () => {
  const navigate = useNavigate();
  const [showTrending, setShowCTrending] = React.useState(false);


  const handleClose = () => setShowCTrending(false)
  const handleOpen = () => setShowCTrending(true)

  return (
    <div className='mybg' >
      <div  >
        <Navigation />
      </div>

      <div className='intro'>
        <Container className='text-white d-flex justify-content-center align-item-center'>

          <Row>
            <Col>
              <div className='title'>Desa Terhubung</div>
              <div className='title'> Negeri Tumbuh</div>
              <div className='subtitle'>Menghubungkan Desa dengan Produsen, Langsung dari Sumbernya.</div>
              <div className='introButton  mt-3 text-center'>
                <motion.button className="motionButton"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  onClick={handleOpen}
                >
                  Mulailah terhubung
                </motion.button>
              </div>
            </Col>
          </Row>

          <Offcanvas show={showTrending} onHide={handleClose} style={{ width: "400vh", backgroundColor: "rgba(0,0,0,0.3)", backdropFilter: "blur(5px)", border: "none", }} >
            <Button variant="dark" onClick={handleClose} style={{ position: "fixed", top: 10, right: 10, zIndex: 1060, }} >X</Button>
            <Offcanvas.Body>
              <CreateAccount />
            </Offcanvas.Body>
          </Offcanvas>
        </Container>
      </div>
    </div>
  );
}
export default Homepage;