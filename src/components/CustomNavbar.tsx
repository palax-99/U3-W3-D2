import { Navbar, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const CustomNavbar = () => {
  return (
    <Navbar bg="black" variant="dark" expand="lg" className="mb-5 shadow">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
          🚀 Spaceflight News
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
