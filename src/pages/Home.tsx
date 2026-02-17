import { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import ArticleCard from "../components/ArticleCard";
import type { Article } from "../types/Article";

const Home = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://api.spaceflightnewsapi.net/v4/articles")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Errore nella richiesta");
        }
        return response.json();
      })
      .then((data) => {
        setArticles(data.results);
        setLoading(false);
      })
      .catch(() => {
        setError("Errore nel caricamento articoli");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Container fluid className="mt-5 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container fluid className="mt-5">
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Row className="g-4">
      {articles.map((article) => (
        <Col
          key={article.id}
          xs={12} // 📱 1 colonna
          md={4} // 📲 3 colonne
          lg={3} // 💻 4 colonne
        >
          <ArticleCard article={article} />
        </Col>
      ))}
    </Row>
  );
};

export default Home;
