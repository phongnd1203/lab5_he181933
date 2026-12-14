import { Navbar as BsNavbar, Container, Nav, Button } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <BsNavbar bg="dark" variant="dark" expand="md">
      <Container>
        <BsNavbar.Brand as={Link} to="/">
          Employee System
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="main-nav" />
        <BsNavbar.Collapse id="main-nav" className="justify-content-end">
          <Nav className="align-items-md-center gap-2">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/directories">
              Directories
            </Nav.Link>
            <Button as={Link} to="/employees/create" variant="primary">
              Create Employee
            </Button>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}

export default Navbar;
