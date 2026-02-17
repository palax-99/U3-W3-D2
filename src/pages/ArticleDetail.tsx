import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Spinner, Alert } from "react-bootstrap";
import type { Article } from "../types/Article";

const ArticleDetail = () => {
  const { id } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`https://api.spaceflightnewsapi.net/v4/articles/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Errore nella richiesta");
        }
        return response.json();
      })
      .then((data) => {
        setArticle(data);
        setLoading(false);
      })
      .catch((error) => {
        setError("Errore nel caricamento articolo");
        setLoading(false);
        console.log(error);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (!article) {
    return null;
  }

  return (
    <Card className="shadow-sm">
      <Card.Img variant="top" src={article.image_url} />

      <Card.Body>
        <Card.Title>{article.title}</Card.Title>

        <Card.Text className="text-muted">{new Date(article.published_at).toLocaleDateString()}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default ArticleDetail;
