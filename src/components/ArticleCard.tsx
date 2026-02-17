import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { Article } from "../types/Article";

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <Card className="h-100 shadow border-0 card-hover">
      <div style={{ height: "200px", overflow: "hidden" }}>
        <Card.Img
          variant="top"
          src={article.image_url}
          style={{
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6 fw-bold">{article.title}</Card.Title>

        <Card.Text className="text-muted small">{new Date(article.published_at).toLocaleDateString()}</Card.Text>

        <Link to={`/articles/${article.id}`} style={{ textDecoration: "none" }}>
          <Button variant="dark" className="mt-auto w-100">
            Leggi articolo
          </Button>
        </Link>
      </Card.Body>
    </Card>
  );
};

export default ArticleCard;
