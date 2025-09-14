import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <Container
      className="text-center py-5"
      style={{ maxWidth: "720px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}
    >
      <Row className="justify-content-center mb-4">
        <Col>
          <h1
            style={{
              fontWeight: "700",
              fontSize: "2.8rem",
              color: "#2c3e50",
              marginBottom: "1rem",
            }}
          >
            🧸 ברוכים הבאים לחנות הצעצועים שלנו
          </h1>
          <p
            style={{
              fontSize: "1.25rem",
              color: "#555",
              lineHeight: "1.6",
              marginBottom: "2rem",
            }}
          >
            עולם מלא בכיף ודמיון מחכה לכם כאן! אצלנו תמצאו מבחר ענק של צעצועים איכותיים המתאימים לכל הגילאים.
          </p>
        </Col>
      </Row>

      <Row className="justify-content-center mb-5">
        <Col>
          <img
            src="https://cdn.pixabay.com/photo/2017/06/01/18/13/toys-2368259_1280.jpg"
            alt="תצוגת צעצועים"
            className="img-fluid shadow"
            style={{
              borderRadius: "20px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
              maxHeight: "400px",
              objectFit: "cover",
              width: "100%",
            }}
          />
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col xs={10} md={6} lg={4}>
          <Link to="/products" style={{ textDecoration: "none" }}>
            <Button
              variant="primary"
              size="lg"
              style={{
                width: "100%",
                fontWeight: "600",
                fontSize: "1.2rem",
                borderRadius: "12px",
                boxShadow: "0 5px 15px rgba(33, 150, 243, 0.4)",
                transition: "background-color 0.3s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#1565c0")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#1976d2")}
            >
               עיין בצעצועים שלנו
            </Button>
          </Link>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
