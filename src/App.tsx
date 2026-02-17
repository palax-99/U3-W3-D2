import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import Home from "./pages/Home";
import ArticleDetail from "./pages/ArticleDetail";
import CustomNavbar from "./components/CustomNavbar";

function App() {
  return (
    <BrowserRouter>
      <CustomNavbar />
      <Container fluid className="px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles/:id" element={<ArticleDetail />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
