import { Container } from "react-bootstrap";
import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateEmployee from "./pages/CreateEmployee";
import EditEmployee from "./pages/EditEmployee";

function App() {
  return (
    <Routes>
      <Route
        element={
          <>
            <Navbar />
            <Container className="py-4">
              <Outlet />
            </Container>
          </>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/employees/edit/:id" element={<EditEmployee />} />
      </Route>
      <Route
        path="/employees/create"
        element={
          <Container className="py-4 min-vh-100 d-flex align-items-center justify-content-center">
            <CreateEmployee />
          </Container>
        }
      />
    </Routes>
  );
}

export default App;
