import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

function AppNavbar({ onRefresh }) {
  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
      <Container fluid>
        <Navbar.Brand href="#">
          <i className="bi bi-speedometer2 me-2"></i>
          Professional Dashboard
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#" onClick={onRefresh}>
              <i className="bi bi-arrow-repeat"></i> Refresh
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
